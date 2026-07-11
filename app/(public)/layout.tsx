import { Header } from "@/components/features/header";
import { SiteFooter } from "@/components/features/site-footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Overlay the header so the page background reaches the top edge. */}
      <div className="fixed inset-x-0 top-0 z-50">
        <Header />
      </div>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      <SiteFooter />
    </div>
  );
}
