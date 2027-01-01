// Canonical origin and social preview settings, shared by every page's metadata.

export const SITE_URL = "https://everythingaiml.thedeveloperstory.com";

export const OG_IMAGE = { url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: "Everything AI/ML" };

/**
 * Open Graph and Twitter metadata for one page. Next.js replaces these objects
 * whole rather than merging them with the root layout's, so a page that sets
 * its own title must also repeat the image.
 */
export function socialMetadata({ title, description, url }: { title: string; description: string; url: string }) {
  return {
    openGraph: { title, description, url, siteName: "Everything AI/ML", type: "website" as const, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image" as const, title, description, images: [OG_IMAGE.url] },
  };
}
