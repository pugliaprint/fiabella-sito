import Image from "next/image";
import it from "@/content/it.json";
import { assets } from "@/data/assets";
import { BLOG_PATH } from "@/data/blog-paths";

type FooterCopy = Pick<typeof it, "footer" | "a11y">;

export function SiteFooter({ copy = it }: { copy?: FooterCopy }) {
  return (
  <footer>
    <div className="container footer-grid">
      <div className="footer-brand">
        <Image src={assets.brand.appIcon.src} alt="" width={42} height={42} />
        <span>Fiabella</span>
      </div>
      <p className="footer-meta">
        {copy.footer.copyright} · Powered by{" "}
        <a className="footer-powered" href="https://pugliaprint.com">pugliaprint</a>
      </p>
      <nav aria-label={copy.a11y.footerNav}>
        <a href={BLOG_PATH}>Blog</a>
        <a href="https://fiabella.vercel.app/privacy.html">{copy.footer.privacy}</a>
        <a href="mailto:pugliaprint@gmail.com">{copy.footer.contact}</a>
        <a href="https://www.pinterest.com/fiabellaapp">Pinterest</a>
      </nav>
    </div>
  </footer>
  );
}
