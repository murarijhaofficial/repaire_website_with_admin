import { Analytics } from "../../components/Analytics";
import { SiteFooter } from "../../components/SiteFooter";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="public-site" id="page-top">
      {children}
      <SiteFooter />
      <Analytics />
    </div>
  );
}
