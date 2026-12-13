import Link from "next/link";
import { CubeMarker } from "@/components/BrandMark";

export default function LocalizedNotFound() {
  return (
    <section className="bg-[#FFFFFF] py-24 lg:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <div className="rounded-2xl bg-[#F7F8FA] border border-slate-200/70 p-10 sm:p-14">
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-[#13285B]">
            <CubeMarker />
            <span>404 • PAGE NOT FOUND</span>
          </div>
          <h1 className="font-display mt-5 text-3xl sm:text-5xl font-semibold text-[#13285B] tracking-tight">
            Advisory Page Not Found
          </h1>
          <p className="mt-4 text-base text-slate-600">
            Return to the White Cubes Valuation &amp; Advisory homepage or
            explore our certified UAE services.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/en"
              className="rounded-full bg-[#13285B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0f204a] transition-colors"
            >
              English Homepage
            </Link>
            <Link
              href="/ar"
              className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#13285B] hover:border-[#C49A45] transition-colors"
            >
              الصفحة الرئيسية (العربية)
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
