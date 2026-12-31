import Image from "next/image";
import styles from "./Book.module.css";

/** 한 쪽에 까는 것. 빈 종이거나 그림이다. */
export type Layer =
  | "paper"
  | {
      src: string;
      width: number;
      height: number;
      alt: string;
      /** 펼친 면이 그림 한 장이면 그 절반만 쓴다. */
      half?: "left" | "right";
      /** 검은 배경과 구분할 테두리 */
      outlined?: boolean;
      /** 비치는 종이. 덮었는지, 펼쳐서 뒤집혔는지 */
      tracing?: "closed" | "open";
    };

/** 아래에서 위로 쌓는 순서 */
export type SideLayers = Layer[];

type Picture = Exclude<Layer, "paper">;

const sizesOf = ({ half }: Picture) =>
  half ? "(max-width: 760px) 100vw, 104vh" : "(max-width: 760px) 100vw, 52vh";

function LayerView({ layer }: { layer: Layer }) {
  if (layer === "paper") return <div className={`${styles.layer} ${styles.paper}`} />;

  const { src, width, height, alt, half, outlined, tracing } = layer;
  const image = (
    <Image
      src={src}
      width={width}
      height={height}
      alt={alt}
      sizes={sizesOf(layer)}
      className={`${styles.layer} ${half ? styles[`${half}Half`] : ""} ${outlined ? styles.outlined : ""}`}
      /* 넘기는 순간 빈 종이가 보이지 않게 그림을 풀고 나서 그린다. */
      decoding="sync"
      priority
    />
  );
  if (!tracing) return image;
  return <div className={`${styles.layer} ${styles.tracing} ${styles[tracing]}`}>{image}</div>;
}

/** 책의 왼쪽이나 오른쪽, 또는 넘어가는 종이의 앞면이나 뒷면 */
export function Side({
  part,
  layers,
}: {
  part: "left" | "right" | "front" | "back";
  layers: SideLayers;
}) {
  return (
    <div className={`${styles.side} ${styles[part]}`} data-part={part}>
      {layers.map((layer, i) => (
        <LayerView key={i} layer={layer} />
      ))}
    </div>
  );
}

/** 곧 넘길 면의 그림을 보이지 않게 불러 둔다. */
export function Waiting({ faces }: { faces: { left?: SideLayers; right?: SideLayers }[] }) {
  const pictures = new Map<string, Picture>();
  for (const { left = [], right = [] } of faces) {
    for (const layer of [...left, ...right]) {
      if (layer !== "paper") pictures.set(layer.src, layer);
    }
  }
  return (
    <div className={styles.waiting} aria-hidden="true">
      {[...pictures.values()].map((picture) => (
        <Image
          key={picture.src}
          src={picture.src}
          width={picture.width}
          height={picture.height}
          alt=""
          sizes={sizesOf(picture)}
          loading="eager"
        />
      ))}
    </div>
  );
}
