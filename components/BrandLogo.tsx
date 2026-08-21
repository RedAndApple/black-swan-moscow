import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  dark?: boolean;
  priority?: boolean;
};

export default function BrandLogo({ className = "", dark = false, priority = false }: BrandLogoProps) {
  return <Image
    className={`brand-logo${dark ? " brand-logo--dark" : ""}${className ? ` ${className}` : ""}`}
    src="/brand/blackswan-logo-white.png"
    alt="THE BLACK SWAN — pub & shop"
    width={200}
    height={132}
    priority={priority}
  />;
}
