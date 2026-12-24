export default function Note() {
  return (
    <svg
      viewBox="0 0 1000 550"
      role="img"
      aria-label="Apuntes de física con el recorrido de una pelota, fórmulas y un pósit"
    >
      <g fontFamily="Caveat" fontSize="32" fill="#172337" fontWeight="600">
        <path
          d="M61 91L525 81"
          stroke="#ffe46e"
          strokeWidth="26"
          opacity=".8"
        />
        <text x="64" y="92" fontSize="55" transform="rotate(-1 64 92)">
          Movimiento parabólico
        </text>
        <text x="810" y="78" fill="#345ee9" transform="rotate(3 810 78)">
          Física · T. 3
        </text>
        <g
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
        >
          <path
            stroke="#273344"
            d="M102 424L100 154m-9 13 9-14 10 13M74 401Q305 397 608 402l-15-9m15 9-15 9"
          />
          <path
            d="M335 400V187H102"
            stroke="#a2aab9"
            strokeDasharray="7 9"
            strokeWidth="2"
          />
          <path
            className="arc"
            d="M102 400Q330 -25 568 400"
            stroke="#275adf"
            strokeWidth="5"
            strokeDasharray="11 10"
          />
          <path
            d="M102 400L178 259l-19 10m19-10 1 21M155 399q0-30-28-39"
            stroke="#069877"
            strokeWidth="4"
          />
          <path
            d="M331 187h100l-15-9m15 9-13 9"
            stroke="#099477"
            strokeWidth="4"
          />
          <path
            d="M485 204v62l-8-13m8 13 8-13"
            stroke="#e56449"
            strokeWidth="4"
          />
          <path d="M324 169q-2-29-34-36m7 11-8-11 13-4" stroke="#285bed" />
        </g>
        <circle cx="335" cy="187" r="9" fill="#295bea" />
        <text x="124" y="140" fill="#285bed">
          altura máxima
        </text>
        <text x="65" y="156">
          y
        </text>
        <text x="615" y="410">
          x
        </text>
        <text x="121" y="263" fill="#077b66">
          v₀
        </text>
        <text x="165" y="384" fill="#077b66">
          0
        </text>
        <text x="500" y="241" fill="#db5136">
          g
        </text>
        <text x="234" y="451" fill="#2458df">
          alcance horizontal
        </text>
        <text x="639" y="165" fill="#285bed" fontSize="40">
          Ecuaciones
        </text>
        <path
          d="M643 176q80-7 155-4"
          stroke="#285bed"
          strokeWidth="3"
          fill="none"
        />
        <text x="640" y="230">
          x(t) = v₀ cos(0) · t
        </text>
        <text x="640" y="289">
          y(t) = v₀ sen(0) · t − ½gt²
        </text>
        {/* Caveat no tiene la letra theta: se dibuja como un 0 con una raya */}
        <path
          d="M791.5 221.5l6-.8M793.5 280.5l6-.8"
          stroke="#172337"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M170.5 375.5l6-.8"
          stroke="#077b66"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <g transform="translate(667 339) rotate(4)">
          <path
            d="M0 0H238V118L217 140H0Z"
            fill="#ffeb91"
            style={{ filter: "drop-shadow(1px 5px 5px #12192322)" }}
          />
          <path d="M217 140v-22h21" fill="#e7ce61" />
          <path d="M72 -11h96v23H72Z" fill="#f3d9ac" opacity=".7" />
          <text x="24" y="58">
            ¡Recuerda!
          </text>
          <text x="24" y="104">
            g ≈ 9,81 m/s²
          </text>
        </g>
      </g>
    </svg>
  );
}
