import { useState } from "react";
import { products, type ProductId } from "../content";
import { Terrain, type Peak } from "./Terrain";

const peaks: (Peak & { id: ProductId })[] = [
  { id: "kernova", x: 0.4, y: 0.25, h: 1, s: 0.15, tone: "saas" },
  { id: "pageharbor", x: 0.77, y: 0.36, h: 0.88, s: 0.13, tone: "saas" },
  { id: "ade", x: 0.32, y: 0.7, h: 0.86, s: 0.13, tone: "open" },
  { id: "clipforge", x: 0.7, y: 0.8, h: 0.96, s: 0.14, tone: "open" },
];

export function TopoMap() {
  const [active, setActive] = useState<ProductId | null>(null);
  return (
    <div className="topo">
      <Terrain peaks={peaks} active={active} />
      <nav aria-label="Products on the map">
        {peaks.map((p, i) => {
          const product = products[p.id];
          return (
            <a
              key={p.id}
              href={`#${p.id}`}
              className={`pin ${product.kind}`}
              style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%`, animationDelay: `${650 + i * 110}ms` }}
              onPointerEnter={() => setActive(p.id)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(p.id)}
              onBlur={() => setActive(null)}
            >
              <img src={product.logo} alt="" width="36" height="36" />
              <span>
                <strong>{product.name}</strong>
                <small>{product.short}</small>
              </span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
