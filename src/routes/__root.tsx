import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { SiteLayout } from "@/components/site/SiteLayout";

function NotFoundComponent() {
  return (
    <SiteLayout>
      <section className="bg-gradient-soft py-20 sm:py-28">
        <div className="container mx-auto max-w-xl px-4 text-center">
          <p className="text-7xl font-bold text-primary">404</p>
          <h1 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">Page not found</h1>
          <p className="mt-3 text-muted-foreground">The page you are looking for does not exist or has been moved.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-gradient-hero px-6 py-3 font-semibold text-white shadow-soft"
            >
              Go to home page
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-primary px-6 py-3 font-semibold text-primary hover:bg-secondary"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Dhreeti Clinic Arrah – Physician, Gynecologist, Ultrasound" },
      {
        name: "description",
        content:
          "Dhreeti Clinic, Maulabag, Arrah: MBBS physician & gynecologist, normal delivery, day care, ultrasound, pathology & ECG. OPD Mon–Fri 8–2 & 4–6 PM, Sat–Sun 8–12 PM. Call 99015 15300.",
      },
      { name: "author", content: "Dhreeti Clinic" },
      { property: "og:title", content: "Dhreeti Clinic — Ara, Bihar" },
      {
        property: "og:description",
        content:
          "Healthcare in Maulabag, Arrah: physician, gynecologist, normal delivery, day care, ultrasound, pathology & ECG. Call 99015 15300.",
      },
      { property: "og:image", content: "https://www.dhreeticlinics.com/og-image.png" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.dhreeticlinics.com/og-image.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  // index.html carries a fallback title/description for link previews and no-JS visitors.
  // Once the app runs, each page sets its own, so remove the fallbacks to avoid duplicates.
  useEffect(() => {
    document.querySelectorAll("[data-static]").forEach((el) => el.remove());
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <HeadContent />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
