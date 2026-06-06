"use client";
import { useRouter } from "next/navigation";

interface BreadcrumbProps {
  links: { name: string; href: string }[];
}

const Breadcrumb = ({ links }: BreadcrumbProps) => {
  const router = useRouter();

  return (
    <div className="border-b border-t  border-[#f0f0f0] animate-[fadeUp_.4s_ease_both]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 text-[13px] text-[#86868b]">
        <span
          className="hover:text-black cursor-pointer transition-colors"
          onClick={() => router.push("/")}
        >
          Home
        </span>
        {links.map((link, i) => (
          <span key={i} className="flex items-center gap-2">
            <span className="text-[#c4c4c8]">/</span>
            <span
              className="hover:text-black cursor-pointer transition-colors"
              onClick={() => router.push(link.href)}
            >
              {link.name}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Breadcrumb;
