// Small logo shown in front of each technology tag on the Expertise page.
// Brand logos come from Devicon (MIT, see src/assets/tech/DEVICON-LICENSE);
// the concept icons (SQL, APIs, private AI, MCP, RAG) are drawn for this site.
// The single-colour logo is used as a mask so it takes the tag's gold, and
// the full-colour logo, where there is one, fades in on hover. The colour
// files are only requested once `withColor` is set (after the first hover),
// so they don't compete with the page's first load.

const files = import.meta.glob("../assets/tech/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});
const url = (name) => files[`../assets/tech/${name}.svg`];

// Keyed by the English tag, since translations rename some of them.
const ICONS = {
  AWS: "amazonwebservices",
  Azure: "azure",
  GCP: "googlecloud",
  Terraform: "terraform",
  Kubernetes: "kubernetes",
  "GitHub Actions": "githubactions",
  "GitLab CI/CD": "gitlab",
  PostgreSQL: "postgresql",
  Cassandra: "cassandra",
  MySQL: "mysql",
  DynamoDB: "dynamodb",
  SQL: "database",
  Java: "java",
  Kotlin: "kotlin",
  Rust: "rust",
  "Node.js": "nodejs",
  React: "react",
  TypeScript: "typescript",
  "REST APIs": "api",
  "On-premises AI": "server",
  Linux: "linux",
  "Private inference": "chip",
  "Data control": "lock",
  "MCP servers": "plug",
  RAG: "rag",
};

export default function TechIcon({ name, withColor = false }) {
  const key = ICONS[name];
  const mono = key && url(key);
  if (!mono) return null;
  const color = withColor && url(`${key}-color`);
  return (
    <span
      className={`tech-icon${color ? " has-color" : ""}`}
      style={{ "--icon": `url("${mono}")` }}
      aria-hidden="true"
    >
      {color && <img src={color} alt="" decoding="async" />}
    </span>
  );
}
