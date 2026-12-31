import { useEffect, useRef, useState } from "react";
import Note from "./Note.jsx";

const paths = {
  download: "M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4",
  pen: "M4 20l5-1L21 7q1-1 0-2l-2-2q-1-1-2 0L5 15zM14 6l4 4M5 15l4 4",
  undo: "M9 5 3 11l6 6M4 11h10q7 0 7 8",
  clear: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",
  book: "M4 3h16v18H4zM8 3v18m3-13h6",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  close: "M5 5l14 14M5 19 19 5",
};
function Icon({ name }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
function Brand() {
  return (
    <a className="brand" href="#inicio">
      <img src="./favicon.svg" alt="" width="38" height="38" />
      AtlasNotes
    </a>
  );
}

const apk =
  "https://github.com/Pakitoh0/Atlasnotes/releases/latest/download/AtlasNotes.apk";

const colors = {
  Azul: "#275deb",
  Negro: "#202436",
  Rojo: "#ee6653",
  Verde: "#13a580",
  Amarillo: "#ffbf2e",
};
function Tablet({ drawing, setDrawing }) {
  const [ink, setInk] = useState("Azul");
  const [lines, setLines] = useState([]);
  const pointer = useRef(null);
  function draw(event) {
    const svg = event.currentTarget;
    const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      svg.getScreenCTM().inverse(),
    );
    const point = x.toFixed(1) + "," + y.toFixed(1);
    if (event.type === "pointerdown" && pointer.current === null) {
      pointer.current = event.pointerId;
      svg.setPointerCapture(event.pointerId);
      setLines((previous) => [
        ...previous,
        { color: colors[ink], d: "M" + point + "l.1 .1" },
      ]);
    } else if (pointer.current === event.pointerId) {
      setLines((previous) =>
        previous.map((line, i) =>
          i === previous.length - 1
            ? { ...line, d: line.d + "L" + point }
            : line,
        ),
      );
    }
  }
  return (
    <section id="demo" aria-label="Demostración de escritura">
      <div className="device">
        <div className="bar">
          <span>
            <Icon name="book" />
            {drawing ? "Borrador" : "Física I"}
          </span>
          <div className="palette">
            <button
              type="button"
              className="write"
              aria-label="Escribir"
              aria-pressed={drawing}
              onClick={() => setDrawing(true)}
            >
              <Icon name="pen" />
            </button>
            {Object.entries(colors).map(([name, value]) => (
              <button
                type="button"
                key={name}
                aria-label={name}
                aria-pressed={ink === name}
                onClick={() => {
                  setInk(name);
                  setDrawing(true);
                }}
              >
                <i style={{ background: value }} />
              </button>
            ))}
          </div>
          <div>
            <button
              type="button"
              aria-label="Deshacer"
              disabled={!lines.length || !drawing}
              onClick={() => setLines(lines.slice(0, -1))}
            >
              <Icon name="undo" />
            </button>
            {drawing && (
              <button
                type="button"
                aria-label="Borrar todo"
                onClick={() => setLines([])}
              >
                <Icon name="clear" />
              </button>
            )}
            {drawing && (
              <button
                type="button"
                aria-label="Volver al ejemplo"
                onClick={() => setDrawing(false)}
              >
                <Icon name="close" />
              </button>
            )}
          </div>
        </div>
        <div className="paper">
          {drawing ? (
            <svg
              viewBox="0 0 1000 550"
              role="img"
              aria-label="Zona para dibujar con el dedo, el ratón o un lápiz"
              style={{ touchAction: "none", cursor: "crosshair" }}
              onPointerDown={draw}
              onPointerMove={draw}
              onLostPointerCapture={() => (pointer.current = null)}
            >
              {!lines.length && (
                <text
                  x="500"
                  y="280"
                  textAnchor="middle"
                  fill="#59637d"
                  fontFamily="Caveat"
                  fontSize="46"
                >
                  Dibuja aquí…
                </text>
              )}
              {lines.map(({ d, color }, i) => (
                <path
                  key={i}
                  d={d}
                  stroke={color}
                  fill="none"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </svg>
          ) : (
            <Note />
          )}
        </div>
      </div>
      <div className="stylus" aria-hidden="true" />
      <button
        type="button"
        className="caption"
        onClick={() => setDrawing(!drawing)}
      >
        {drawing ? "Volver a los apuntes" : "Probar el lápiz"}
        <Icon name="arrow" />
      </button>
    </section>
  );
}

function Sketches() {
  return (
    <div aria-hidden="true">
      <svg
        className="plane"
        viewBox="0 0 245 170"
        fill="none"
        stroke="#285be8"
        strokeWidth="3.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path
          d="M3 149C76 175 117 96 76 100S59 185 155 77"
          strokeDasharray="8 10"
          strokeWidth="2.6"
        />
        <g className="fly">
          <path d="M107 48 226 9 189 111 157 74 138 89 139 60Z" fill="#fff" />
          <path d="M139 60 226 9 151 68 138 89Z" fill="#aac7ff" />
          <path d="M151 68 189 111" />
        </g>
      </svg>
      <svg
        className="stars"
        viewBox="0 0 140 140"
        stroke="#232735"
        strokeWidth="3"
        strokeLinejoin="round"
        fill="#ffcf42"
      >
        <path d="M53 28Q57 69 92 76Q57 80 50 119Q47 82 11 76Q49 70 53 28Z" />
        <path d="M104 9Q105 31 125 35Q106 38 102 59Q100 38 82 35Q101 31 104 9Z" />
        <path d="M103 92q2 14 15 16-14 3-16 17-2-13-15-17 13-2 16-16Z" />
      </svg>
    </div>
  );
}
const features = [
  [
    "Cuadernos",
    "Alterna entre bolígrafo, estilográfica y pluma de ave. Cada pluma recuerda su color y tres grosores. Elige papel rayado, cuadriculado, de puntos, Cornell o pentagrama, y una de las 16 portadas.",
  ],
  [
    "Pizarra infinita",
    "Amplía un esquema en cualquier dirección con pósits, tablas y figuras. Une las ideas con conectores que se mueven con ellas.",
  ],
  [
    "Anotaciones PDF",
    "Abre las diapositivas de clase, subraya lo importante y escribe tus dudas en el margen. Al volver a abrir el PDF en AtlasNotes, puedes seguir editando tus trazos.",
  ],
  [
    "Audio de la clase",
    "Graba mientras escribes. Lo que apuntas queda vinculado a la grabación, tanto en los cuadernos como en la pizarra.",
  ],
  [
    "Exportar",
    "Saca una nota o una pizarra en PDF, PNG o JPEG para entregarla, imprimirla o compartirla.",
  ],
  [
    "Biblioteca",
    "Ordena tus notas en carpetas de colores y marca tus favoritas. Si borras algo sin querer, búscalo en la papelera.",
  ],
];
const latest = [
  [
    "Ocho temas",
    "Predeterminado, Focus, Nórdico, Terminal, Plano, Teorema, Estudio y Manuscrito. Cambian los colores, las formas y el sitio de la barra, en claro y en oscuro.",
  ],
  [
    "15 añadidos",
    "Maquetar la nota, tablas que se calculan, comprobar los pasos de un desarrollo, reacciones químicas, código, regla a escala o probar bocetos de pantallas. Los pones o quitas cuando quieras.",
  ],
  [
    "Fórmulas en tus notas",
    "Rodea una fórmula escrita a mano y pásala a LaTeX, o sácala de un PDF. Hay que importar antes el modelo de fórmulas.",
  ],
  [
    "Barra y subrayador",
    "La barra se ajusta del 70 al 120 % y el subrayador tiene transparencia del 1 al 10.",
  ],
];
const news = [
  [
    "Repaso con cinta",
    "Tapa con cinta lo que quieras memorizar. Al repasar, lo destapas de uno en uno y puedes volver a empezar.",
  ],
  [
    "Búsqueda en toda la biblioteca",
    "Encuentra nombres, etiquetas, fórmulas y texto escrito con teclado o dentro de un PDF. No lee la letra a mano ni los PDF escaneados.",
  ],
  [
    "Enlaces entre notas",
    "Rodea algo con el lazo y enlázalo a otra nota, a una página, a un punto de la pizarra o a un PDF. Con «Volver» regresas a donde estabas.",
  ],
  [
    "Etiquetas de color",
    "Marca las notas por asignatura o por examen y filtra la biblioteca para ver solo esas.",
  ],
  [
    "Calcular",
    "Selecciona una operación con el lazo y la app escribe el resultado. Si está escrita a mano, antes tienes que importar el modelo de fórmulas.",
  ],
  [
    "Exportar solo unas páginas",
    "Elige desde qué página hasta cuál quieres exportar o compartir, sin sacar el cuaderno entero.",
  ],
];
const faq = [
  [
    "¿Qué necesito para usar AtlasNotes?",
    "Una tablet con Android 8 o posterior. Lo más cómodo es escribir con un lápiz como el S Pen, pero también puedes hacerlo con el dedo.",
  ],
  [
    "¿Dónde se guardan mis apuntes?",
    "En tu dispositivo. La app funciona sin cuenta y sin permiso de Internet. El micrófono solo lo pide cuando grabas audio.",
  ],
  [
    "¿Cómo hago una copia de seguridad?",
    "Selecciona tus carpetas en la biblioteca y pulsa «Copia de seguridad…». Se crea un archivo .atlasnotes que puedes guardar fuera de la tablet. Para recuperarlo, usa «Restaurar copia de seguridad…» en el menú «Nuevo»: tus notas aparecen en una carpeta nueva, sin sobrescribir nada.",
  ],
  [
    "¿Puede pasar mi letra a texto?",
    "Sí, sin conexión. En la pizarra, una línea escrita a mano pasa a texto. Las fórmulas pasan a LaTeX, también en tus notas desde la 1.0.3. Necesitas una tablet ARM de 64 bits e importar antes los modelos, que se descargan aparte: unos 8 MB para el texto y 320 MB para las fórmulas. A veces se equivoca, así que revisa el resultado antes de aplicarlo.",
  ],
];
const steps = [
  [
    "Descarga",
    "Abre esta página en la tablet y pulsa «Descargar». Si el navegador avisa de que el archivo puede ser dañino, pulsa «Descargar igualmente»: sale con cualquier app que no venga de Google Play.",
  ],
  [
    "Abre el archivo",
    "Toca el aviso de descarga completada. Si ya no lo ves, abre la app «Archivos» o «Mis archivos», entra en Descargas y toca AtlasNotes.apk.",
  ],
  [
    "Instala",
    "La primera vez, la tablet te pedirá permiso. Pulsa «Ajustes», activa el interruptor, vuelve atrás y pulsa «Instalar».",
  ],
];
const help = [
  [
    "Mi tablet Samsung no me deja instalarla",
    "Suele ser el Bloqueador automático. Entra en Ajustes, Seguridad y privacidad, Bloqueador automático y apágalo. Instala AtlasNotes y vuelve a encenderlo.",
  ],
  [
    "Sale un aviso de Google Play Protect",
    "Google avisa cuando no conoce una app. Si la has descargado con el botón de esta página, pulsa «Más detalles» y después «Instalar de todas formas».",
  ],
  [
    "Dice que la app no es compatible",
    "Hace falta Android 8 o posterior. No funciona en iPad ni en ordenadores.",
  ],
  [
    "Ya la tengo. ¿Cómo la actualizo?",
    "Repite los mismos pasos, sin borrar la app antes. La versión nueva se instala encima y tus notas se conservan.",
  ],
];
const Questions = ({ items }) =>
  items.map(([q, a]) => (
    <details key={q}>
      <summary>{q}</summary>
      <p>{a}</p>
    </details>
  ));

const News = ({ items }) => (
  <dl className="news">
    {items.map(([title, description]) => (
      <div key={title}>
        <dt>{title}</dt>
        <dd>{description}</dd>
      </div>
    ))}
  </dl>
);

export default function App() {
  const [drawing, setDrawing] = useState(false);
  const [menu, setMenu] = useState(false);
  const header = useRef(null);
  useEffect(() => {
    if (!menu) return;
    function close(event) {
      if (
        event.type === "keydown"
          ? event.key === "Escape"
          : !header.current.contains(event.target)
      )
        setMenu(false);
    }
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, [menu]);
  function start() {
    setDrawing(true);
    document.getElementById("demo").scrollIntoView({ block: "center" });
  }
  return (
    <>
      <header id="inicio" ref={header}>
        <Brand />
        <nav className={menu ? "open" : ""} onClick={() => setMenu(false)}>
          <a href="#funciones">Funciones</a>
          <a href="#novedades">Novedades</a>
          <a href="#instalar">Instalar</a>
          <a href="#tecnologia">Tecnología</a>
          <a href="#preguntas">Preguntas</a>
        </nav>
        <a className="btn dark" href={apk}>
          <Icon name="download" />
          Descargar
        </a>
        <button
          type="button"
          className="menu"
          aria-label="Menú"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? "×" : "☰"}
        </button>
      </header>
      <main>
        <div className="intro">
          <Sketches />
          <h1>
            Tus apuntes,{" "}
            <em>
              sin límites.
              <svg viewBox="0 0 405 30" aria-hidden="true">
                <path
                  d="M6 22Q195 -5 398 13Q263 10 119 25"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </em>
          </h1>
          <p>
            Escribe a mano, anota tus PDF y conecta ideas en una
            <br className="wide" /> pizarra infinita. Todo en tu tablet Android,
            sin conexión.
          </p>
          <div className="actions">
            <button type="button" className="btn" onClick={start}>
              <Icon name="pen" />
              Probar el lápiz
            </button>
            <a href="#funciones" className="btn light">
              Ver funciones
              <Icon name="arrow" />
            </a>
          </div>
        </div>
        <Tablet drawing={drawing} setDrawing={setDrawing} />
        <section id="funciones" className="content">
          <h2>
            De la clase <em>al repaso.</em>
          </h2>
          <div className="features">
            {features.map(([title, description], i) => (
              <article key={title}>
                <b>0{i + 1}</b>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="novedades" className="content">
          <h2>
            Lo nuevo en <em>la 1.0.3</em>
          </h2>
          <p>
            Una capa de personalización: la app se adapta a lo que estudias.
          </p>
          <div className="shots">
            <img
              src="./img/novedades-temas.jpg"
              width="660"
              height="800"
              loading="lazy"
              alt="Pantalla para elegir tema, con una muestra de cada uno"
            />
            <img
              src="./img/novedades-anadidos.jpg"
              width="660"
              height="800"
              loading="lazy"
              alt="Lista de añadidos en Ajustes, cada uno con su interruptor"
            />
          </div>
          <News items={latest} />
          <h3 className="before">También desde la 1.0.2</h3>
          <News items={news} />
          <p className="all">
            <a href="https://github.com/Pakitoh0/Atlasnotes/releases">
              Cambios de todas las versiones
            </a>
          </p>
        </section>
        <section id="instalar" className="content">
          <h2>
            Instálala en <em>tres pasos.</em>
          </h2>
          <div className="features">
            {steps.map(([title, description], i) => (
              <article key={title}>
                <b>0{i + 1}</b>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <a className="btn get" href={apk}>
            <Icon name="download" />
            Descargar AtlasNotes
          </a>
          <div className="help">
            <div>
              <h3>¿Algo no va?</h3>
              <Questions items={help} />
            </div>
            <div className="qr">
              <img
                src="./img/qr-instalar.svg"
                width="148"
                height="148"
                loading="lazy"
                alt="Código QR que abre esta página en la tablet"
              />
              <p>
                <strong>¿Estás en el ordenador?</strong> Apunta aquí con la
                cámara de la tablet para seguir en ella.
              </p>
            </div>
          </div>
        </section>
        <section className="content tech" id="tecnologia">
          <h2>
            Dentro de <em>AtlasNotes</em>
          </h2>
          <p>
            La interfaz está escrita en{" "}
            <strong>Kotlin con Jetpack Compose</strong>. La pizarra se dibuja
            con <strong>OpenGL ES</strong> y los PDF se muestran con{" "}
            <strong>PDFium</strong>, un motor en C++. Todo se procesa en la
            propia tablet.
          </p>
          <p>
            AtlasNotes es software libre con licencia MIT y nació a partir de
            XNotes. Puedes leer{" "}
            <a href="https://github.com/Pakitoh0/Atlasnotes">
              el código en GitHub
            </a>
            .
          </p>
        </section>
        <section className="content" id="preguntas">
          <h2>Preguntas frecuentes</h2>
          <Questions items={faq} />
        </section>
      </main>
      <footer>
        <Brand />
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </>
  );
}
