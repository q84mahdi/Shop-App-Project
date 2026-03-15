"use client";

import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image from "next/image";
import { useEffect, useState } from "react";

interface ImageCoverProps {
  src: string | StaticImport | null;
  width: number;
  height: number;
  fill?: boolean;
  priority?: boolean;
}

function ImageCover({
  src,
  width,
  height,
  fill = false,
  priority = false,
}: ImageCoverProps) {
  const [imgSrc, setImgSrc] = useState<string | StaticImport>(
    "/images/no-image.webp",
  );

  useEffect(() => {
    if (src) {
      setImgSrc(src);
    } else {
      setImgSrc("/images/no-image.webp");
    }
  }, [src]);

  if (fill) {
    return (
      <Image
        src={imgSrc}
        alt="product-image"
        fill
        priority={priority}
        style={{ objectFit: "contain" }}
      />
    );
  } else {
    return (
      <Image
        src={imgSrc}
        alt="product-image"
        width={width}
        height={height}
        priority={priority}
        style={{ objectFit: "contain" }}
      />
    );
  }
}
export default ImageCover;
