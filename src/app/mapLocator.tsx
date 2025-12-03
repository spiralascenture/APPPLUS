// MapLocator.tsx
import React, { useEffect, useRef, useState } from "react";

type Provider = {
  id: string;
  name: string;
  description?: string;
  xPercent: number; // 0..100
  yPercent: number; // 0..100
  category?: string;
};

/* ---------- Mock API ---------- */
function mockFetchProviders(): Promise<Provider[]> {
  // Simulates an API call. Coordinates are % of image width/height.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: "p1", name: "João Serviços", description: "Encanador", xPercent: 52, yPercent: 46, category: "Serviços" },
        { id: "p2", name: "Ana Beleza", description: "Cabeleireira", xPercent: 60, yPercent: 50, category: "Beleza" },
        { id: "p3", name: "Oficina Rapid", description: "Mecânica", xPercent: 44, yPercent: 58, category: "Auto" },
        { id: "p4", name: "Café Central", description: "Comida & Bebida", xPercent: 50, yPercent: 35, category: "Alimentação" },
        { id: "p5", name: "Mapa Exemplo", description: "Exemplo de provedor", xPercent: 49, yPercent: 50, category: "Demo" },
      ]);
    }, 500); // small delay
  });
}

/* ---------- Main Component ---------- */
export default function MapLocator(): JSX.Element {
  const MAP_IMAGE_URL = "/map-placeholder.jpg"; // <-- replace with your map image path or import
  // If you don't have an image, you can use a data URI or place a file in public/ folder.

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInnerRef = useRef<HTMLDivElement | null>(null);

  // Transform state
  const [scale, setScale] = useState<number>(1);
  const [translate, setTranslate] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastTranslateRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Data
  const [providers, setProviders] = useState<Provider[]>([]);
  const [filtered, setFiltered] = useState<Provider[]>([]);
  const [query, setQuery] = useState<string>("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    mockFetchProviders().then((data) => {
      setProviders(data);
      setFiltered(data);
    });
  }, []);

  // Filter when query changes
  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) setFiltered(providers);
    else setFiltered(providers.filter((p) => p.name.toLowerCase().includes(q)));
  }, [query, providers]);

  /* ---------- Interaction Handlers (pan + zoom) ---------- */
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    function onMouseDown(e: MouseEvent) {
      isDraggingRef.current = true;
      dragStartRef.current = { x: e.clientX, y: e.clientY };
      lastTranslateRef.current = { ...translate };
      container.style.cursor = "grabbing";
    }
    function onMouseMove(e: MouseEvent) {
      if (!isDraggingRef.current || !dragStartRef.current) return;
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      setTranslate({ x: lastTranslateRef.current.x + dx, y: lastTranslateRef.current.y + dy });
    }
    function endDrag() {
      isDraggingRef.current = false;
      dragStartRef.current = null;
      if (container) container.style.cursor = "grab";
    }
    function onWheel(e: WheelEvent) {
      e.preventDefault();
      const delta = -e.deltaY;
      const zoomFactor = 0.0015 * delta;
      setScale((s) => {
        const next = Math.min(Math.max(0.6, s + zoomFactor * s), 3);
        return Number(next.toFixed(3));
      });
    }

    container.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", endDrag);
    container.addEventListener("wheel", onWheel, { passive: false });

    // initial cursor
    container.style.cursor = "grab";

    return () => {
      container.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", endDrag);
      container.removeEventListener("wheel", onWheel);
    };
  }, [translate]);

  /* ---------- Helpers ---------- */
  function centerOnProvider(p: Provider) {
    // Compute translation so the provider is centered in the container.
    const container = mapContainerRef.current;
    const inner = mapInnerRef.current;
    if (!container || !inner) return;

    const contRect = container.getBoundingClientRect();
    const innerRect = inner.getBoundingClientRect();

    // provider position in pixels inside inner (based on percentage)
    const px = (p.xPercent / 100) * innerRect.width;
    const py = (p.yPercent / 100) * innerRect.height;

    // position to move: want px,py to be at cont center
    const targetCenterX = contRect.width / 2;
    const targetCenterY = contRect.height / 2;

    const newTranslateX = targetCenterX - px;
    const newTranslateY = targetCenterY - py;

    setTranslate({ x: newTranslateX, y: newTranslateY });
    setSelectedId(p.id);
  }

  function handlePinClick(p: Provider) {
    centerOnProvider(p);
    setSelectedId(p.id === selectedId ? null : p.id);
  }

  /* ---------- Render ---------- */
  return (
    <>
      <style>{`
        :root{
          --bg: #ece8d9;
          --map-card: #fff;
          --accent: #000;
          --muted: #b4b6b0;
        }
        * { box-sizing: border-box; }
        body { margin:0; font-family: Inter, Arial, Helvetica, sans-serif; background: var(--bg); }

        .page {
          padding: 18px;
          max-width: 720px;
          margin: 0 auto;
        }

        .top {
          display:flex;
          align-items:center;
          justify-content:space-between;
          margin-bottom: 14px;
        }
        .icon-circle {
          width:36px; height:36px; border-radius:50%; background:#f6f6f6; display:flex; align-items:center; justify-content:center; border:1px solid #ddd;
        }
        .hamb {
          font-size:26px;
        }

        .search-row {
          display:flex;
          justify-content:center;
          margin-bottom: 12px;
        }
        .search {
          width:86%;
          max-width:520px;
          background: #fff;
          border-radius:24px;
          border:2px solid #111;
          padding:8px 12px;
          display:flex;
          align-items:center;
          gap:8px;
        }
        .search input {
          border: none;
          outline: none;
          width:100%;
          font-weight:600;
          letter-spacing:0.5px;
        }

        .map-frame {
          width:100%;
          height:420px;
          background: #f0f0f0;
          border-radius: 8px;
          overflow: hidden;
          position: relative;
          box-shadow: 0 6px 18px rgba(0,0,0,0.06);
        }

        /* inner map (large image) */
        .map-inner {
          position: absolute;
          left: 50%;
          top: 50%;
          transform-origin: 0 0;
          will-change: transform;
          user-select: none;
        }

        .map-image {
          display:block;
          width: 900px; /* base width of the image used as reference; pins use percentage, so this can be any */
          height: auto;
          max-width: none;
        }

        /* pin */
        .pin {
          position: absolute;
          width: 36px;
          height: 36px;
          transform: translate(-50%, -100%);
          cursor: pointer;
          display:flex;
          align-items:center;
          justify-content:center;
          border-radius: 50%;
          box-shadow: 0 4px 8px rgba(0,0,0,0.25);
          transition: transform 160ms ease, box-shadow 160ms ease;
        }
        .pin .dot {
          width:18px; height:18px; border-radius:50%; background: radial-gradient(circle at 35% 30%, #fff 0%, #47a 20%, #6df 100%);
          border:2px solid #fff;
        }
        .pin:hover { transform: translate(-50%, -100%) scale(1.08); box-shadow: 0 6px 12px rgba(0,0,0,0.32); }

        .pin.selected { transform: translate(-50%, -100%) scale(1.25); }

        .info {
          position:absolute;
          min-width:160px;
          padding:8px 10px;
          background: rgba(255,255,255,0.95);
          border-radius:8px;
          box-shadow:0 6px 12px rgba(0,0,0,0.12);
          transform: translate(-50%, -110%);
          left:50%;
          bottom:100%;
          font-size:13px;
          display:none;
        }
        .pin.show-info + .info { display:block; }

        /* list / side results */
        .results {
          margin-top:12px;
          display:flex;
          gap:8px;
          overflow-x:auto;
          padding-bottom:6px;
        }
        .result-card {
          background: #fff;
          border-radius:10px;
          padding:10px 12px;
          min-width:180px;
          box-shadow:0 4px 8px rgba(0,0,0,0.06);
          display:flex;
          flex-direction:column;
          gap:6px;
          cursor:pointer;
        }
        .result-card small { color: var(--muted); font-size:12px; }

        /* footer nav */
        .footer {
          position:fixed;
          left:0; right:0; bottom:12px;
          display:flex;
          justify-content:center;
          pointer-events:none;
        }
        .nav {
          width:calc(100% - 60px);
          max-width:520px;
          background: transparent;
          display:flex;
          justify-content:space-between;
          align-items:center;
          pointer-events:auto;
        }
        .nav .btn {
          background:#fff;
          width:40px;height:40px;border-radius:50%;
          display:flex;align-items:center;justify-content:center;
          box-shadow:0 6px 12px rgba(0,0,0,0.12);
        }
        .center-bar {
          height:10px;
          width:60%;
          background:#000;
          border-radius:20px;
        }

        /* responsive */
        @media (max-width:520px){
          .map-frame { height: 62vh; }
          .search { width: 94%; }
        }
      `}</style>

      <div className="page">
        <div className="top">
          <div className="icon-circle">👤</div>
          <div className="hamb">☰</div>
        </div>

        <div className="search-row">
          <div className="search" role="search">
            <span>🔍</span>
            <input
              aria-label="Pesquisar prestadores"
              placeholder="PESQUISA"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div
          className="map-frame"
          ref={mapContainerRef}
          // clicking outside pins should deselect
          onClick={() => setSelectedId(null)}
        >
          {/* inner map: transform applied */}
          <div
            ref={mapInnerRef}
            className="map-inner"
            style={{
              transform: `translate(${translate.x}px, ${translate.y}px) scale(${scale}) translate(-50%, -50%)`,
            }}
            onClick={(e) => {
              // prevent outer click from firing when clicking inside the inner region
              e.stopPropagation();
            }}
          >
            {/* map image */}
            <img
              src={MAP_IMAGE_URL}
              alt="map"
              className="map-image"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
            />

            {/* pins: position using percentages relative to the image element */}
            {filtered.map((p) => {
              // positioning: left/top in % of the image's natural width/height
              // We'll set style using percentage values, but since .map-inner is positioned by translate(-50%,-50%) we need absolute coords.
              return (
                <React.Fragment key={p.id}>
                  <div
                    className={`pin ${selectedId === p.id ? "selected show-info" : ""}`}
                    style={{
                      left: `${p.xPercent}%`,
                      top: `${p.yPercent}%`,
                    }}
                    onClick={(ev) => {
                      ev.stopPropagation();
                      handlePinClick(p);
                    }}
                    title={p.name}
                    role="button"
                    aria-label={`Pin ${p.name}`}
                  >
                    <div className="dot" />
                  </div>

                  {/* inline info box placed near the same coords using an absolutely positioned element
                      we render it here as a separate sibling to keep layout stable */}
                  {selectedId === p.id ? (
                    <div
                      className="info"
                      style={{
                        left: `${p.xPercent}%`,
                        top: `${p.yPercent}%`,
                        transform: "translate(-50%, -120%)",
                        position: "absolute",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <strong>{p.name}</strong>
                      <div style={{ fontSize: 13, color: "#555" }}>{p.description}</div>
                      <div style={{ marginTop: 6 }}>
                        <button
                          style={{
                            padding: "6px 10px",
                            borderRadius: 6,
                            border: "none",
                            background: "#111",
                            color: "#fff",
                            cursor: "pointer",
                          }}
                          onClick={() => alert(`Abrir perfil de ${p.name}`)}
                        >
                          Ver perfil
                        </button>
                      </div>
                    </div>
                  ) : null}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* results / quick list */}
        <div className="results" aria-live="polite">
          {filtered.length === 0 ? (
            <div style={{ color: "#666", padding: 8 }}>Nenhum prestador encontrado</div>
          ) : (
            filtered.map((p) => (
              <div
                key={p.id}
                className="result-card"
                onClick={() => centerOnProvider(p)}
                role="button"
                aria-label={`Ir para ${p.name}`}
              >
                <strong>{p.name}</strong>
                <small>{p.description}</small>
                <small style={{ color: "#999" }}>{p.category}</small>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="footer">
        <div className="nav">
          <div className="btn">🏠</div>
          <div className="center-bar" />
          <div className="btn">➡️</div>
        </div>
      </div>
    </>
  );
}
