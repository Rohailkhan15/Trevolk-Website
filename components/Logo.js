import Image from "next/image";

/*
 * Trevolk logo, from the v3 SVG masters in /public/brand.
 * variant="primary": navy wordmark for white or Cream backgrounds.
 * variant="dark": white wordmark for Ink Navy backgrounds.
 * variant="icon": the T alone, for small spaces (min 24px).
 */
export default function Logo({ variant = "primary", height = 32, priority = false }) {
  if (variant === "icon") {
    return (
      <Image
        src="/brand/trevolk-icon.svg"
        alt="Trevolk"
        width={height}
        height={height}
        priority={priority}
        unoptimized
        className="shrink-0"
      />
    );
  }
  const src = variant === "dark" ? "/brand/trevolk-logo-dark.svg" : "/brand/trevolk-logo-primary.svg";
  return (
    <Image
      src={src}
      alt="Trevolk"
      width={Math.round(height * 4.375)}
      height={height}
      priority={priority}
      unoptimized
      className="max-w-none shrink-0"
      style={{ height, width: "auto" }}
    />
  );
}
