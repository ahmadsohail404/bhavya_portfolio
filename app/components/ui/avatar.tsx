import Image from "next/image";
import { cn } from "@/lib/utils";

export default function Avatar({
  src,
  alt,
  size = 192,
  rounded = "rounded-2xl",
  className,
  objectPosition = "center",
}: {
  src: string;
  alt: string;
  size?: number;
  rounded?: string;
  className?: string;
  objectPosition?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden ring-1 ring-black/10 shadow bg-white",
        rounded,
        className
      )}
      style={{
        width: size,
        height: size,
      }}
    >
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        style={{ objectFit: "cover", objectPosition }}
        priority
      />
    </div>
  );
}
