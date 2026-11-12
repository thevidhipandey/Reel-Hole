import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

// Reel Hole's homepage shares the attached branding board image.
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Reel Hole" },
      { name: "description", content: "Fall down the rabbit hole. Keep what you find." },
      { property: "og:title", content: "Reel Hole" },
      { property: "og:description", content: "Fall down the rabbit hole. Keep what you find." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://id-preview--8a62fe91-035c-4e69-b4d4-e927021a2ae1.lovable.app/__l5e/assets-v1/ef69857d-ea69-4985-b030-4f7dcabf638e/reel-hole-social-preview.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://id-preview--8a62fe91-035c-4e69-b4d4-e927021a2ae1.lovable.app/__l5e/assets-v1/ef69857d-ea69-4985-b030-4f7dcabf638e/reel-hole-social-preview.png" },
    ],
  }),
});

const ReelHoleApp = lazy(() => import("@/reelhole/ReelHoleApp"));
const hasKeys = Boolean(import.meta.env['VITE_SUPABASE_URL'] && import.meta.env['VITE_SUPABASE_ANON_KEY']);

function Index() {
  if (!hasKeys)
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}>
        <p>Reel Hole needs its sign-in connection keys (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY) to open.</p>
      </div>
    );
  return (
    <ClientOnly fallback={<div className="boot hand big">Opening REEL HOLE…</div>}>
      <Suspense fallback={<div className="boot hand big">Opening REEL HOLE…</div>}>
        <ReelHoleApp />
      </Suspense>
    </ClientOnly>
  );
}
