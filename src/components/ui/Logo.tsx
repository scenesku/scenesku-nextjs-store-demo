import Image from "next/image";

export function Logo({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <Image
      src="/logo.svg"
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      className={`logo-svg${className ? ` ${className}` : ""}`}
    />
  );
}
