import { createFileRoute } from "@tanstack/react-router";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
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

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return (
    <div
      className="flex min-h-screen items-center justify-center"
      style={{ backgroundColor: "#fcfbf8" }}
    >
      <img
        data-lovable-blank-page-placeholder="REMOVE_THIS"
        src="https://cdn.gpteng.co/blank-app-v1.svg"
        alt="Your app will live here!"
      />
    </div>
  );
}
