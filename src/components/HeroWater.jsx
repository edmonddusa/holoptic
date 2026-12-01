import { useEffect, useRef } from "react";

// Animates the Danube in the hero photo with plain WebGL. The photo is drawn
// with the same crop as the CSS `background-size: cover` it replaces; below
// the waterline each pixel is shifted by a few travelling waves, so the gold
// reflections ripple and glint. The CSS background stays underneath as the
// fallback when WebGL is missing or the user prefers reduced motion.

const SOURCES = [
  { src: "/images/budapest-chain-bridge-night-1600.webp", width: 1600 },
  { src: "/images/budapest-chain-bridge-night-3200.webp", width: 3200 },
];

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

// Where the water starts, in image uv. The left pier's footing reaches lower.
float horizon(float x) {
  float pier = smoothstep(0.13, 0.15, x) * (1.0 - smoothstep(0.30, 0.32, x));
  return mix(0.468, 0.52, pier);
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
  float h = horizon(uv.x);
  float depth = clamp((uv.y - h) / (1.0 - h), 0.0, 1.0);
  float water = smoothstep(0.0, 0.04, depth);
  float t = uTime;

  // Project the pixel onto a flat river seen in perspective: distance z
  // grows towards the horizon, and the river's x widens with distance.
  // Ripples are wider than they are deep, so x is sampled more coarsely.
  float z = 1.0 / (depth + 0.06);
  vec2 p = vec2((uv.x - 0.5) * z * 2.2, z * 5.0);

  // Surface slope by finite differences; the slope bends the reflection.
  vec2 e = vec2(0.08, 0.0);
  float sx = surface(p + e.xy, t) - surface(p - e.xy, t);
  float sy = surface(p + e.yx, t) - surface(p - e.yx, t);

  // Nearby ripples move the image further on screen than distant ones.
  float amp = 0.06 / z * water;
  vec2 shift = vec2(sx, sy * 0.6) * amp;
  vec2 suv = clamp(uv + shift, vec2(0.0), vec2(1.0));
  // Never pull the bridge or embankment down into the water.
  suv.y = max(suv.y, mix(uv.y, h + 0.002, water));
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

export default function HeroWater({ className }) {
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
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uScale = gl.getUniformLocation(program, "uScale");
    const uOffset = gl.getUniformLocation(program, "uOffset");
    const uTime = gl.getUniformLocation(program, "uTime");

    let image = null;
    let texture = null;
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
      const mobile = window.matchMedia("(max-width: 850px)").matches;
      const [px, py] = mobile ? [0.3, 0.5] : [0.5, 0.3];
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
      if (!frame && visible && !document.hidden && image) frame = requestAnimationFrame(loop);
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

    const wanted = canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2);
    const maxTexture = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    const source =
      SOURCES.find((s) => s.width >= wanted && s.width <= maxTexture) ||
      SOURCES.filter((s) => s.width <= maxTexture).pop();

    const img = new Image();
    img.decoding = "async";
    img.src = source.src;
    img
      .decode()
      .then(() => {
        if (disposed) return;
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
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
