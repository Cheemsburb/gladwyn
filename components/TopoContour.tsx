"use client";

import { useRef, useState, type MouseEvent } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { contourMeta } from "@/lib/data";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type ContourKind = "index" | "secondary";

const contours: { d: string; kind: ContourKind }[] = [
  {
    d: "M96 256 C96 172 166 122 236 130 C306 138 336 192 328 258 C320 332 250 396 176 393 C120 390 96 320 96 256 Z",
    kind: "index",
  },
  {
    d: "M160 250 C160 216 198 192 232 198 C266 204 276 230 271 254 C265 282 236 304 206 302 C178 299 160 278 160 250 Z",
    kind: "index",
  },
  {
    d: "M190 250 C190 231 212 218 232 222 C252 226 257 240 253 252 C248 268 228 278 210 275 C198 272 190 263 190 250 Z",
    kind: "index",
  },
  {
    d: "M62 262 C62 142 152 82 242 92 C332 102 372 172 362 262 C352 362 262 442 162 442 C92 442 62 362 62 262 Z",
    kind: "secondary",
  },
  {
    d: "M128 252 C128 196 180 158 232 166 C282 174 302 214 296 256 C289 306 238 350 188 347 C150 344 128 298 128 252 Z",
    kind: "secondary",
  },
  {
    d: "M22 84 C82 62 124 112 182 92 C242 72 302 122 380 102",
    kind: "secondary",
  },
  {
    d: "M30 182 C92 202 132 162 192 178 C252 194 302 162 380 182",
    kind: "secondary",
  },
  {
    d: "M42 402 C102 382 152 422 212 406 C272 390 322 432 380 412",
    kind: "secondary",
  },
  {
    d: "M22 462 C82 442 142 472 202 456 C262 440 322 472 380 456",
    kind: "secondary",
  },
];

const elevationLabels = [
  { x: 250, y: 362, label: "800 m" },
  { x: 252, y: 230, label: "1,200 m" },
];

const observationPoints = [
  { x: 120, y: 150 },
  { x: 180, y: 320 },
  { x: 280, y: 200 },
  { x: 300, y: 380 },
  { x: 205, y: 118 },
];

const lonTicks = [100, 152, 204, 256, 308];
const latTicks = [96, 148, 200, 252, 304, 356, 408];

const indexContours = contours.filter((c) => c.kind === "index");
const secondaryContours = contours.filter((c) => c.kind === "secondary");

export default function TopoContour() {
  const reduce = useReducedMotion();
  const mapRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState<{
    x: number;
    y: number;
    lon: number;
    lat: number;
  } | null>(null);

  const { scrollYProgress } = useScroll({
    target: mapRef,
    offset: ["start end", "end start"],
  });
  const secondaryY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const indexY = useTransform(scrollYProgress, [0, 1], [8, -8]);

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const fx = Math.min(Math.max(x / rect.width, 0), 1);
    const fy = Math.min(Math.max(y / rect.height, 0), 1);
    setCursor({
      x,
      y,
      lon: 116.9 + fx * 9.7,
      lat: 21.3 - fy * 16.8,
    });
  }

  return (
    <div className="mx-auto flex w-full max-w-[520px] flex-col border border-hairline bg-bg-surface">
      <div className="flex items-center justify-between border-b border-hairline px-4 py-2">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary">
          Philippine terrain map
        </span>
        <span className="font-mono text-xs text-accent-ink">
          4.5–21.3° N · 116.9–126.6° E
        </span>
      </div>

      <div
        ref={mapRef}
        className="relative aspect-[10/13] w-full overflow-hidden border-b border-hairline"
        onMouseMove={handleMove}
        onMouseLeave={() => setCursor(null)}
      >
        <svg
          viewBox="0 0 400 520"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="map-clip">
              <rect x="48" y="44" width="304" height="416" />
            </clipPath>
          </defs>

          <g clipPath="url(#map-clip)">
            <motion.g
              initial={reduce ? { opacity: 0.55 } : { opacity: 0 }}
              whileInView={{ opacity: 0.55 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              {lonTicks.map((x) => (
                <line
                  key={`lon-${x}`}
                  x1={x}
                  y1="44"
                  x2={x}
                  y2="460"
                  stroke="#DCD9D0"
                  strokeWidth="1"
                />
              ))}
              {latTicks.map((y) => (
                <line
                  key={`lat-${y}`}
                  x1="48"
                  y1={y}
                  x2="352"
                  y2={y}
                  stroke="#DCD9D0"
                  strokeWidth="1"
                />
              ))}
            </motion.g>

            <motion.g style={{ y: reduce ? 0 : secondaryY }}>
              {secondaryContours.map((c, i) => {
                const target = 0.16 + (i % 5) * 0.03;
                return (
                  <motion.path
                    key={`s-${i}`}
                    d={c.d}
                    fill="none"
                    stroke="#2D5A43"
                    strokeWidth={1}
                    initial={
                      reduce
                        ? { pathLength: 1, opacity: target }
                        : { pathLength: 0, opacity: 0 }
                    }
                    whileInView={{ pathLength: 1, opacity: target }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      pathLength: {
                        duration: 1.2,
                        ease: EASE,
                        delay: 0.06 * i,
                      },
                      opacity: { duration: 0.7, ease: EASE, delay: 0.06 * i },
                    }}
                  />
                );
              })}
            </motion.g>

            <motion.g style={{ y: reduce ? 0 : indexY }}>
              {indexContours.map((c, i) => (
                <motion.path
                  key={`i-${i}`}
                  d={c.d}
                  fill="none"
                  stroke="#2D5A43"
                  strokeWidth={1.4}
                  initial={
                    reduce
                      ? { pathLength: 1, opacity: 0.7 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  whileInView={{ pathLength: 1, opacity: 0.7 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    pathLength: {
                      duration: 1.2,
                      ease: EASE,
                      delay: 0.5 + 0.08 * i,
                    },
                    opacity: { duration: 0.6, delay: 0.5 + 0.08 * i },
                  }}
                />
              ))}

              {elevationLabels.map((el) => (
                <motion.text
                  key={el.label}
                  x={el.x}
                  y={el.y}
                  fontSize="9"
                  fill="#2D5A43"
                  className="font-mono"
                  initial={reduce ? { opacity: 0.85 } : { opacity: 0 }}
                  whileInView={{ opacity: 0.85 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 1.1 }}
                >
                  {el.label}
                </motion.text>
              ))}

              <motion.path
                d="M232 240 L226 252 L238 252 Z"
                fill="#C86D51"
                initial={reduce ? { opacity: 0.9 } : { opacity: 0 }}
                whileInView={{ opacity: 0.9 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 1.2 }}
              />
            </motion.g>

            {observationPoints.map((p, i) => (
              <motion.circle
                key={`obs-${i}`}
                cx={p.x}
                cy={p.y}
                r="2.5"
                fill="#C86D51"
                initial={reduce ? { opacity: 0.85 } : { opacity: 0 }}
                whileInView={{ opacity: 0.85 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 1.2 + i * 0.12 }}
              />
            ))}
          </g>

          <rect
            x="48"
            y="44"
            width="304"
            height="416"
            fill="none"
            stroke="#1A211E"
            strokeWidth="1"
            opacity="0.35"
          />

          {lonTicks.map((x) => (
            <line
              key={`tick-top-${x}`}
              x1={x}
              y1="44"
              x2={x}
              y2="40"
              stroke="#4A5550"
              strokeWidth="1"
            />
          ))}
          {lonTicks.map((x) => (
            <line
              key={`tick-bottom-${x}`}
              x1={x}
              y1="460"
              x2={x}
              y2="464"
              stroke="#4A5550"
              strokeWidth="1"
            />
          ))}
          {latTicks.map((y) => (
            <line
              key={`tick-left-${y}`}
              x1="48"
              y1={y}
              x2="44"
              y2={y}
              stroke="#4A5550"
              strokeWidth="1"
            />
          ))}
          {latTicks.map((y) => (
            <line
              key={`tick-right-${y}`}
              x1="352"
              y1={y}
              x2="356"
              y2={y}
              stroke="#4A5550"
              strokeWidth="1"
            />
          ))}

          <text
            x="44"
            y="58"
            textAnchor="end"
            fontSize="8"
            fill="#4A5550"
            className="font-mono"
          >
            21.3° N
          </text>
          <text
            x="44"
            y="458"
            textAnchor="end"
            fontSize="8"
            fill="#4A5550"
            className="font-mono"
          >
            4.5° N
          </text>
          <text
            x="52"
            y="480"
            fontSize="8"
            fill="#4A5550"
            className="font-mono"
          >
            116.9° E
          </text>
          <text
            x="352"
            y="480"
            textAnchor="end"
            fontSize="8"
            fill="#4A5550"
            className="font-mono"
          >
            126.6° E
          </text>

          <g transform="translate(60, 446)" opacity="0.8">
            <line
              x1="0"
              y1="0"
              x2="60"
              y2="0"
              stroke="#4A5550"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1="-3"
              x2="0"
              y2="3"
              stroke="#4A5550"
              strokeWidth="1"
            />
            <line
              x1="60"
              y1="-3"
              x2="60"
              y2="3"
              stroke="#4A5550"
              strokeWidth="1"
            />
            <text
              x="30"
              y="-6"
              textAnchor="middle"
              fontSize="8"
              fill="#4A5550"
              className="font-mono"
            >
              100 km
            </text>
          </g>

          <g transform="translate(326, 54)" opacity="0.8">
            <path
              d="M0 16 L0 0 M0 0 L-5 6 M0 0 L5 6"
              fill="none"
              stroke="#4A5550"
              strokeWidth="1"
            />
            <text
              x="0"
              y="24"
              textAnchor="middle"
              fontSize="9"
              fill="#4A5550"
              className="font-mono"
            >
              N
            </text>
          </g>
        </svg>

        {cursor ? (
          <>
            <div
              className="pointer-events-none absolute inset-y-0 w-px bg-accent-primary/30"
              style={{ left: cursor.x }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 h-px bg-accent-primary/30"
              style={{ top: cursor.y }}
            />
            <div className="pointer-events-none absolute left-2 top-2 border border-hairline bg-bg-canvas/90 px-2 py-1 font-mono text-[0.58rem] leading-tight text-accent-primary backdrop-blur">
              <div>{cursor.lat.toFixed(2)}° N</div>
              <div>{cursor.lon.toFixed(2)}° E</div>
            </div>
          </>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-2">
        <span className="flex items-center gap-1.5 font-mono text-xs text-ink-secondary">
          <span className="h-px w-4 bg-accent-primary opacity-70" /> index
        </span>
        <span className="flex items-center gap-1.5 font-mono text-xs text-ink-secondary">
          <span className="h-px w-4 bg-accent-primary opacity-20" /> secondary
        </span>
        <span className="flex items-center gap-1.5 font-mono text-xs text-ink-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-secondary" />{" "}
          observation
        </span>
      </div>

      <div className="flex-1 p-4">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-ink">
          Location
        </p>
        <ul className="mt-2 space-y-2">
          {contourMeta.map((item) => (
            <li key={item.label}>
              <p className="font-mono text-xs text-ink-primary">{item.label}</p>
              <p className="text-xs leading-relaxed text-ink-secondary">
                {item.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
