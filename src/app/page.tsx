import dynamic from "next/dynamic
import dynamic from "next/dynamic";
import Hero from "@/components/Hero";

// Dynamic imports ile lazy loading
const References = dynamic(() => import("@/components/Referances"), {
  loading: () => (
    <div className="py-24 flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
    </div>
  ),
});

const FavQ = dynamic(() => import("@/components/FavQ"), {
  loading: () => (
    <div className="py-24 flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
    </div>
  ),
});

export default function Home() {
  return (
    <>
      <Hero />

      <Suspense
        fallback={
          <div className="py-24 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
          </div>
        }
      >
        <References />
      </Suspense>

      <Suspense
        fallback={
          <div className="py-24 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
          </div>
        }
      >
        <FavQ />
      </Suspense>
    </>
  );
}
