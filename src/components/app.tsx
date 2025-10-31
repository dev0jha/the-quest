import React, { PropsWithChildren } from "react";
import SiteHeader from "@/components/site-header";
import { siteConfig } from "@/config/site";
import Link from "next/link";

export default function App({ children }: PropsWithChildren) {
  const github = (siteConfig as any).social?.github;
  return (
    <div className="flex min-h-[100dvh] flex-col space-y-6">
      <SiteHeader />
      <main className="container flex-1">{children}</main>
      <footer className="container border-t border-t-secondary/60 py-3 text-center">
        <p className="text-xs text-muted-foreground">
          &copy; 2025 Created by{" "}
          {github ? (
            <Link target="_blank" rel="noreferrer" href={github} className="text-primary">
              {siteConfig.author}
            </Link>
          ) : (
            <span className="text-primary">{siteConfig.author}</span>
          )}{" "}
        </p>
      </footer>
    </div>
  );
}
