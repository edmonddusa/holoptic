import { useEffect, useRef } from "react";

// Animates the river in a hero photo with plain WebGL. The photo is drawn
// with the same crop as the CSS `background-size: cover` it sits on; inside a
// hand-traced water mask each pixel is shifted by a drifting ripple field, so
// the reflections flow left to right with the current. The CSS background
// stays underneath as the fallback when WebGL is missing or the user prefers
// reduced motion.

// Each scene: the photo, the water outline (pixels in a `size` frame), the
// rows where the water starts (`horizon`) and where perspective depth would
// reach 1 (`near`, past the bottom when the river is far away), how strongly
// perspective shrinks the far water (`far`: small for a river running out to
// the horizon, large for one seen from above), the ripple `scale` and
// strength (`amp`), and the CSS background-position it mirrors.
export const SCENES = {
  chainBridge: {
    sources: [
      { src: "/images/budapest-chain-bridge-night-1600.webp", width: 1600 },
      { src: "/images/budapest-chain-bridge-night-3200.webp", width: 3200 },
    ],
    size: [1600, 1067],
    // Everything below the embankment; the left pier's footing reaches lower.
    water: [
      [0, 499],
      [208, 499],
      [240, 555],
      [480, 555],
      [512, 499],
      [1600, 499],
      [1600, 1067],
      [0, 1067],
    ],
    horizon: 0.468,
    near: 1.0,
    edge: 0.04,
    far: 0.06,
    scale: 1.0,
    amp: 1.0,
    position: {
      desktop: [0.5, 0.3],
      mobile: [0.3, 0.5],
      mobileQuery: "(max-width: 850px)",
    },
  },
  parliament: {
    sources: [
      { src: "/images/budapest-parliament-blue-hour-1600.webp", width: 1600 },
      { src: "/images/budapest-parliament-blue-hour-3200.webp", width: 3200 },
    ],
    size: [3200, 2400],
    // The river between the Pest embankment and the Buda rooftops, stopping
    // short of the tree and the church tower that stand in front of it.
    water: [
      [0, 1540],
      [800, 1575],
      [1600, 1615],
      [2200, 1650],
      [2480, 1690],
      [2650, 1690],
      [2940, 1680],
      [2940, 1975],
      [2900, 1965],
      [2830, 1980],
      [2730, 1995],
      [2400, 2010],
      [2390, 1920],
      [2360, 1870],
      [2300, 1860],
      [2160, 1835],
      [1900, 1825],
      [1770, 1815],
      [1770, 1640],
      [1655, 1640],
      [1655, 1795],
      [1600, 1785],
      [1480, 1780],
      [1440, 1750],
      [1400, 1795],
      [1340, 1835],
      [1300, 1860],
      [1250, 1840],
      [1200, 1820],
      [1100, 1780],
      [990, 1745],
      [900, 1750],
      [780, 1755],
      [760, 1690],
      [560, 1690],
      [520, 1725],
      [450, 1725],
      [320, 1740],
      [200, 1765],
      [40, 1795],
      [0, 1790],
    ],
    horizon: 0.642,
    near: 1.08,
    edge: 0.02,
    far: 0.5,
    scale: 3.0,
    amp: 0.13,
    position: {
      desktop: [0.5, 0.58],
      mobile: [0.6, 0.5],
      mobileQuery: "(max-width: 700px)",
    },
  },
};

const VERTEX = `
attribute vec2 aPos;
varying vec2 vScreen;
void main() {
  vScreen = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5); // top-left origin
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT = `
precision highp float;
uniform sampler2D uImage;
uniform sampler2D uWater;  // 1 inside the traced river, 0 elsewhere
uniform vec2 uDepth;       // horizon row, near row
uniform float uEdge;       // depth over which the effect fades in
uniform float uAmp;
uniform float uFar;
uniform float uRipple;
uniform vec2 uScale;   // screen uv -> image uv
uniform vec2 uOffset;
uniform float uTime;
varying vec2 vScreen;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

// The river surface. The current carries the whole pattern left to right
// (in river coordinates, so perspective slows it towards the far bank), and
// each octave churns a little on its own so it never slides by as one sheet.
float surface(vec2 p, float t) {
  p.x -= t * 0.45;
  float v = 0.0;
  float a = 0.5;
  mat2 turn = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    float k = float(i) + 1.0;
    v += a * noise(p + vec2(0.0, sin(t * 0.21 * k + k) * 0.6));
    p = turn * p * 2.1;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vScreen * uScale + uOffset;
  float depth = clamp((uv.y - uDepth.x) / (uDepth.y - uDepth.x), 0.0, 1.0);
  float water = texture2D(uWater, uv).r * smoothstep(0.0, uEdge, depth);
  float t = uTime;

  // Project the pixel onto a flat river seen in perspective: distance z
  // grows towards the horizon, and the river's x widens with distance.
  // Ripples are wider than they are deep, so x is sampled more coarsely.
  float z = 1.0 / (depth + uFar);
  vec2 p = vec2((uv.x - 0.5) * z * 2.2, z * 5.0) * uRipple;

  // Surface slope by finite differences; the slope bends the reflection.
  vec2 e = vec2(0.08, 0.0);
  float sx = surface(p + e.xy, t) - surface(p - e.xy, t);
  float sy = surface(p + e.yx, t) - surface(p - e.yx, t);

  // Nearby ripples move the image further on screen than distant ones.
  float amp = 0.06 / z * uAmp * water;
  vec2 shift = vec2(sx, sy * 0.6) * amp;
  vec2 suv = clamp(uv + shift, vec2(0.0), vec2(1.0));
  // Only ever pull from inside the river, never the bank or the rooftops.
  suv = mix(uv, suv, texture2D(uWater, suv).r);
  vec3 c = texture2D(uImage, suv).rgb;

  // Ripple faces tilted towards the lights catch a little more of them.
  c *= 1.0 + clamp(sy * 2.5, -0.25, 0.35) * water;

  gl_FragColor = vec4(c, 1.0);
}
`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader));
  }
  return shader;
}

function makeTexture(gl, unit, source) {
  gl.activeTexture(unit);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  return texture;
}

// Rasterises the traced outline into a soft-edged mask texture.
function waterMask(scene) {
  const [sw, sh] = scene.size;
  const w = 1024;
  const h = Math.round((w * sh) / sw);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.filter = "blur(1.5px)";
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  scene.water.forEach(([x, y], i) =>
    ctx[i ? "lineTo" : "moveTo"]((x / sw) * w, (y / sh) * h),
  );
  ctx.closePath();
  ctx.fill();
  return canvas;
}

export default function HeroWater({ className, scene = SCENES.chainBridge }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;

    let program;
    try {
      program = gl.createProgram();
      gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
      gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program));
      }
    } catch {
      return; // keep the static CSS background
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uScale = gl.getUniformLocation(program, "uScale");
    const uOffset = gl.getUniformLocation(program, "uOffset");
    const uTime = gl.getUniformLocation(program, "uTime");
    gl.uniform1i(gl.getUniformLocation(program, "uImage"), 0);
    gl.uniform1i(gl.getUniformLocation(program, "uWater"), 1);
    gl.uniform2f(
      gl.getUniformLocation(program, "uDepth"),
      scene.horizon,
      scene.near,
    );
    gl.uniform1f(gl.getUniformLocation(program, "uEdge"), scene.edge);
    gl.uniform1f(gl.getUniformLocation(program, "uAmp"), scene.amp);
    gl.uniform1f(gl.getUniformLocation(program, "uFar"), scene.far);
    gl.uniform1f(gl.getUniformLocation(program, "uRipple"), scene.scale);

    let image = null;
    let texture = null;
    let maskTexture = null;
    let frame = 0;
    let visible = true;
    let disposed = false;
    const start = performance.now();

    // Mirror `background-size: cover` and the CSS background-position.
    function layout() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (!image) return;
      const iw = image.naturalWidth;
      const ih = image.naturalHeight;
      const s = Math.max(w / iw, h / ih);
      const sw = iw * s;
      const sh = ih * s;
      const { desktop, mobile, mobileQuery } = scene.position;
      const [px, py] = window.matchMedia(mobileQuery).matches
        ? mobile
        : desktop;
      gl.uniform2f(uScale, w / sw, h / sh);
      gl.uniform2f(uOffset, ((sw - w) * px) / sw, ((sh - h) * py) / sh);
    }

    function draw(now) {
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    function loop(now) {
      frame = 0;
      if (!visible || document.hidden || !image) return;
      draw(now);
      frame = requestAnimationFrame(loop);
    }

    function resume() {
      if (!frame && visible && !document.hidden && image)
        frame = requestAnimationFrame(loop);
    }

    const resizeObserver = new ResizeObserver(() => {
      layout();
      if (image) draw(performance.now());
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      resume();
    });
    intersectionObserver.observe(canvas);
    document.addEventListener("visibilitychange", resume);

    // Same file the CSS background (and the page's preload) uses, so the
    // browser reuses the download: 1600px up to 850px wide, else 1600 at 1x
    // and 3200 on high-density screens.
    const maxTexture = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    const [small, large] = scene.sources;
    const narrow = window.matchMedia("(max-width: 850px)").matches;
    const source =
      !narrow && (window.devicePixelRatio || 1) > 1 && large.width <= maxTexture
        ? large
        : small;

    const img = new Image();
    img.decoding = "async";
    img.src = source.src;
    img
      .decode()
      .then(() => {
        if (disposed) return;
        maskTexture = makeTexture(gl, gl.TEXTURE1, waterMask(scene));
        texture = makeTexture(gl, gl.TEXTURE0, img);
        image = img;
        layout();
        draw(performance.now());
        canvas.classList.add("is-ready");
        resume();
      })
      .catch(() => {});

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", resume);
      // Free resources but keep the context: StrictMode re-runs this effect
      // on the same canvas, and a lost context could not be reused.
      if (texture) gl.deleteTexture(texture);
      if (maskTexture) gl.deleteTexture(maskTexture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [scene]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
