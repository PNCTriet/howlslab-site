import Image from "next/image";
import { shotSize } from "@/lib/project-view";
import { cn } from "@/lib/utils";

type ProjectImageProps = {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  className?: string;
  width?: number;
  height?: number;
};

export function ProjectImage({
  src,
  alt,
  sizes,
  preload = false,
  className,
  width = shotSize.width,
  height = shotSize.height,
}: ProjectImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      preload={preload}
      unoptimized={src.endsWith(".svg")}
      className={cn("block h-auto w-full", className)}
      style={{ width: "100%", height: "auto" }}
    />
  );
}
