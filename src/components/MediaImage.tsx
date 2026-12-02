"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type MediaImageProps = ImageProps & {
  alt: string;
};

export function MediaImage({ alt, className = "", onLoad, ...props }: MediaImageProps) {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const filled = Boolean(props.fill);

  return (
    <span className={filled ? "media-frame" : "relative block"}>
      {state === "loading" ? <span className="media-skeleton" role="status" aria-label={`Loading ${alt}`} /> : null}
      {state === "error" ? (
        <span className="media-fallback">Image unavailable</span>
      ) : (
        <Image
          {...props}
          alt={alt}
          className={`media-image ${state === "ready" ? "is-ready" : ""} ${className}`}
          onLoad={(event) => {
            setState("ready");
            onLoad?.(event);
          }}
          onError={() => setState("error")}
        />
      )}
    </span>
  );
}
