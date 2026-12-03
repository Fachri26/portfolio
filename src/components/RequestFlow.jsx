import { motion, useReducedMotion } from "framer-motion";

const nodes = [
  { x: 0, y: 168, w: 100, l: "Client" },
  { x: 140, y: 168, w: 100, l: "API Gateway" },
  { x: 290, y: 30, w: 120, l: "Auth / JWT" },
  { x: 290, y: 168, w: 120, l: "Users API" },
  { x: 290, y: 306, w: 120, l: "RabbitMQ" },
  { x: 450, y: 168, w: 100, l: "MySQL" },
];

const paths = [
  "M100,190 L140,190",
  "M240,190 C265,190 265,52 290,52",
  "M240,190 L290,190",
  "M240,190 C265,190 265,328 290,328",
  "M410,190 L450,190",
  "M410,328 C430,328 430,200 450,200",
];

// Diagram alur request: klien → gateway → service → database.
function RequestFlow() {
  const reduceMotion = useReducedMotion();

  return (
    <figure className="mt-10 rounded-2xl border border-edge/80 bg-surface/60 p-4 sm:p-5">
      <svg
        viewBox="0 0 560 380"
        className="w-full"
        role="img"
        aria-label="Diagram alur request dari klien ke database"
      >
        {paths.map((d) => (
          <path key={d} d={d} fill="none" stroke="var(--color-edge)" strokeWidth="1.5" />
        ))}

        <motion.g
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {nodes.map((node, i) => (
            <motion.g
              key={node.l}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.45 }}
            >
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height="44"
                rx="10"
                fill="var(--color-panel-2)"
                stroke="var(--color-edge-strong)"
              />
              <circle cx={node.x + 12} cy={node.y + 22} r="3" fill="var(--color-accent)" />
              <text
                x={node.x + 24}
                y={node.y + 26}
                fill="var(--color-ink)"
                fontSize="11.5"
                fontFamily="IBM Plex Mono, monospace"
              >
                {node.l}
              </text>
            </motion.g>
          ))}
        </motion.g>

        {!reduceMotion &&
          paths.map((d, i) => (
            <circle key={`p-${i}`} r="3.5" fill="#86a6ff" className="packet">
              <animateMotion
                dur="2.2s"
                begin={`${2 + i * 0.45}s`}
                repeatCount="indefinite"
                path={d}
              />
            </circle>
          ))}
      </svg>
      <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
        request flow, client to database
      </figcaption>
    </figure>
  );
}

export default RequestFlow;
