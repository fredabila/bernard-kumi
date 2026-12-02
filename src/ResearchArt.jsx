import React from "react";

const relief =
  "M-69 -16 C-58 -47 -34 -40 -11 -57 S37 -64 52 -40 S81 -16 65 14 S50 55 19 55 S-6 39 -35 36 S-85 14 -69 -16Z";
const parcels = [
  "M-13 13 Q-13 5 -4 5 H88 Q98 5 94 18 L76 60 Q73 67 63 65 L-6 54 Q-13 53 -13 45Z",
  "M106 14 Q109 5 121 5 H184 Q196 5 191 19 L175 62 Q171 70 161 70 H95 Q83 70 88 58Z",
  "M205 12 Q207 5 215 5 H308 Q320 5 318 19 L305 70 Q303 80 291 78 L196 66 Q184 64 189 53Z",
];
export default function ResearchArt({ kind }) {
  return (
    <svg
      className="research-art"
      viewBox="0 0 300 160"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {kind === "parcels" && (
        <>
          <rect width="300" height="160" fill="#e6ddc1" />
          {[0, 1, 2].map((row) => (
            <g
              key={row}
              transform={`translate(${-row * 23} ${row * 76 - 12}) rotate(-7 150 80)`}
            >
              {parcels.map((d, i) => (
                <path
                  key={d}
                  d={d}
                  fill={["#879578", "#b09a66", "#c2c298"][(row + i) % 3]}
                  stroke="#f4efdd"
                  strokeWidth="2"
                />
              ))}
            </g>
          ))}
          <path
            d="M-10 123 Q62 105 104 117 T202 115 T311 95"
            fill="none"
            stroke="#f7f0d9"
            strokeWidth="6"
          />
        </>
      )}
      {kind === "contours" && (
        <>
          <rect width="300" height="160" fill="#364d48" />
          {[
            [82, 65, 1.22],
            [270, 145, 0.82],
          ].map(([x, y, scale]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
              {[1.9, 1.66, 1.43, 1.2, 0.98, 0.76, 0.55, 0.34].map((s, i) => (
                <path
                  key={s}
                  d={relief}
                  transform={`scale(${s})`}
                  fill={i % 2 ? "#526c5c" : "#466253"}
                  stroke="#c6cea8"
                  strokeWidth={1.1 / s}
                />
              ))}
            </g>
          ))}
        </>
      )}
      {kind === "settlement" && (
        <>
          <rect width="300" height="160" fill="#dfd5ba" />
          <path
            d="M-16 133 Q60 162 110 115 T206 56 Q259 47 314 5"
            stroke="#869d96"
            fill="none"
            strokeWidth="22"
          />
          <path
            d="M-5 39 Q62 47 100 56 T182 89 Q224 107 303 103"
            fill="none"
            stroke="#fcf5e4"
            strokeWidth="10"
          />
          {[
            [18, 22],
            [48, 29],
            [77, 33],
            [109, 40],
            [145, 48],
            [174, 60],
            [207, 76],
            [239, 85],
            [266, 83],
            [21, 60],
            [51, 66],
            [79, 76],
            [110, 85],
            [157, 106],
            [187, 117],
            [224, 129],
            [252, 120],
          ].map(([x, y], i) => (
            <rect
              key={x + "," + y}
              x={x}
              y={y}
              width={i % 2 ? 16 : 20}
              height="11"
              rx="4"
              transform={`rotate(${(i % 3) * 8} ${x} ${y})`}
              fill={i % 3 ? "#987556" : "#758566"}
            />
          ))}
        </>
      )}
    </svg>
  );
}
