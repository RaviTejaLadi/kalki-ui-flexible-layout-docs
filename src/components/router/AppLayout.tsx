import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { Div, Link, ScrollToTop, Spinner } from "kalki-ui";
import { FooterSection } from "@/pages/homePage/FooterSection";
import { Navbar } from "../shared/TopBar/Navbar";

export const AppLayout = () => {
  return (
    <Div className="kalki-ui docs-shell relative flex min-h-screen flex-col rounded-none transition-none">
      <Link
        to="#main-content"
        onClick={(e) => {
          e.preventDefault();
          const main = document.getElementById("main-content");
          main?.focus();
          main?.scrollIntoView();
        }}
        className="sr-only text-foreground focus:not-sr-only focus:fixed focus:left-3 focus:top-2 focus:z-[60] focus:rounded-md focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to content
      </Link>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="min-w-0 flex-grow pt-14">
        <Suspense
          fallback={
            <Div className="flex min-h-[40vh] items-center justify-center bg-transparent">
              <Spinner />
            </Div>
          }
        >
          <Outlet />
          <ScrollToTop variant="outline" />
        </Suspense>
      </main>
      <FooterSection />
    </Div>
  );
};
