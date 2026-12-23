import Image from "next/image";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { assets } from "@/data/assets";
import { IT_HOME_PATH } from "@/data/site";
import styles from "./blog.module.css";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className={styles.header}>
        <div className="container">
          <a className={styles.brand} href={IT_HOME_PATH}>
            <Image src={assets.brand.appIcon.src} alt="" width={42} height={42} />
            Fiabella
          </a>
        </div>
      </header>
      {children}
      <SiteFooter />
    </>
  );
}
