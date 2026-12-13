import Link from "next/link";
import Image from "next/image";
import LeafIcon from "@/public/icon-leaf.png";
import { site } from "@/lib/site";

export default function Logo({ href = "/", className = "" }) {
  return (
    <Link href={href} className={`flex items-center gap-2 ${className}`}>
      <Image src={LeafIcon} alt="" className="h-8 w-8" priority />
      <span className="font-display text-ink text-lg font-bold tracking-tight">
        {site.name}
      </span>
    </Link>
  );
}
