import Image from "next/image";

type LogoProps = {
  className?: string;
  priority?: boolean;
  alt?: string;
  variant?: "default" | "light";
};

export default function Logo({
  className = "h-7 w-auto",
  priority = false,
  alt = "Odin logo",
  variant = "default",
}: LogoProps) {
  return (
    <Image
      src={variant === "light" ? "/odin-logo-light.svg" : "/odin-logo.svg"}
      alt={alt}
      width={90}
      height={28}
      className={className}
      priority={priority}
    />
  );
}
