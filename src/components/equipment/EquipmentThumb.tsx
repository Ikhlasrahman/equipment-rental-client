import Image from "next/image";

// Small square photo for table rows
export function EquipmentThumb({ src, alt }: { src: string; alt: string }) {
  return <Image src={src} alt={alt} width={56} height={56} className="size-14 shrink-0 rounded-xl object-cover" />;
}
