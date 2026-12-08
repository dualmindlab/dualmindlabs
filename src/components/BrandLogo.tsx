import Image from "next/image";
import { SITE_LOGO } from "@/lib/site";

export default function BrandLogo({ size }: { size: number }) {
  return (
    <Image
      src={SITE_LOGO}
      alt="Dual Mind Labs"
      width={size}
      height={size}
      style={{ borderRadius: "var(--radius-sm)" }}
    />
  );
}
