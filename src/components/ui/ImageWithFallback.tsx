"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

interface ImageWithFallbackProps extends ImageProps {
  fallbackClassName?: string;
}

export function ImageWithFallback({
  fallbackClassName = "bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-800 dark:to-gray-900",
  alt,
  className,
  ...props
}: ImageWithFallbackProps) {
  const [error, setError] = useState(false);

  if (error || !props.src) {
    return (
      <div
        className={`${fallbackClassName} ${className ?? ""}`}
        role="img"
        aria-label={alt}
      />
    );
  }

  return (
    <Image
      alt={alt}
      className={className}
      {...props}
      onError={() => setError(true)}
    />
  );
}
