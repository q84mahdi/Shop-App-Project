"use client";

import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image from "next/image";
import { useEffect, useState } from "react";

interface ImageCoverWithoutFill {
  src: string | StaticImport | null;
  width: number;
  height: number;
  fill?: false;
  priority?: boolean;
}
interface ImageCoverWithFill {
  src: string | StaticImport | null;
  width?: undefined;
  height?: undefined;
  fill: true;
  priority?: boolean;
}

type ImageCoverProps = ImageCoverWithoutFill | ImageCoverWithFill;

function ImageCover({
  src,
  width,
  height,
  fill,
  priority,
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
