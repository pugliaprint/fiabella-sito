import Image from "next/image";
import { assets, type Asset } from "@/data/assets";
import { AssetFrame } from "./AssetFrame";
import { Character } from "./Character";
import { Header } from "./Header";
import { LanguageStory } from "./LanguageStory";
import { ModeSwitcher } from "./ModeSwitcher";
import { ParallaxBackdrop } from "./ParallaxBackdrop";
import { Reveal } from "./Reveal";
import { StoreBadges } from "./StoreBadges";
import { StoryWorld } from "./StoryWorld";

type Copy = typeof import("@/content/it.json");

const parentBenefitIcons = [assets.modeIcons.read, assets.modeIcons.record, assets.modeIcons.listen];

function SceneBackdrop({
  asset,
  priority = false,
  className = "",
  parallax = false,
}: {
  asset: Asset;
  priority?: boolean;
  className?: string;
  parallax?: boolean;
}) {
  if (parallax) {
    return <ParallaxBackdrop asset={asset} priority={priority} className={className} />;
  }

  return (
    <Image
      className={`scene-backdrop ${className}`}
      src={asset.src}
      alt=""
      fill
      priority={priority}
      sizes="100vw"
      aria-hidden="true"
    />
  );
}

function Atmosphere({ variant }: { variant: "stars" | "fireflies" | "mixed" }) {
  return (
    <div className={`atmosphere atmosphere-${variant}`} aria-hidden="true">
      {Array.from({ length: 12 }, (_, index) => <i key={index} />)}
    </div>
  );
}

function Ground({
  src,
  className = "",
  sizes = "760px",
}: {
  src: string;
  className?: string;
  sizes?: string;
}) {
  return <Image className={`ground-image ${className}`} src={src} alt="" fill sizes={sizes} aria-hidden="true" />;
}

function TabletPreview() {
  return (
    <div className="tablet-preview">
      <span className="tablet-camera" aria-hidden="true" />
      <AssetFrame asset={assets.app.home} priority sizes="(max-width: 820px) 88vw, 620px" />
    </div>
  );
}

export function HomePage({ copy, locale }: { copy: Copy; locale: string }) {
  return (
    <>
      <Header nav={copy.nav} locale={locale} languageLabels={copy.languages.labels} a11y={copy.a11y} />
      <main>
        <section className="hero scene scene-edge edge-meadow" id="hero" data-header-theme="dark">
          <SceneBackdrop asset={assets.scenes.hero} priority parallax />
          <span className="sr-only">{copy.a11y.heroCaption}</span>
          <div className="scene-veil" aria-hidden="true" />
          <Atmosphere variant="mixed" />
          <div className="container hero-grid">
            <Reveal className="hero-copy">
              <p className="eyebrow">{copy.hero.eyebrow}</p>
              <h1>{copy.hero.title}</h1>
              <p className="lead">{copy.hero.subtitle}</p>
              <p className="age-note">{copy.hero.age}</p>
              <StoreBadges
                locale={locale}
                appStoreLabel={copy.a11y.appStoreLabel}
                appStoreAlt={copy.a11y.appStoreAlt}
                playStoreLabel={copy.a11y.playStoreLabel}
                playStoreSoon={copy.a11y.playStoreSoon}
              />
              <p className="store-microcopy">{copy.hero.microcopy}</p>
            </Reveal>

            <Reveal className="hero-stage">
              <div className="hero-ground">
                <Ground src={assets.grounds.meadow} sizes="760px" />
              </div>
              <TabletPreview />
              <div className="hero-character hero-guizzino"><Character name="guizzino" priority sizes="150px" /></div>
              <div className="hero-character hero-nocciolina"><Character name="nocciolina" priority sizes="155px" /></div>
            </Reveal>
          </div>
          <a className="scroll-cue" href="#come-funziona" aria-label={copy.a11y.scrollCue}><span /></a>
        </section>

        <section className="modes scene scene-edge edge-page" id="come-funziona" data-header-theme="dark">
          <SceneBackdrop asset={assets.scenes.modes} />
          <div className="scene-veil" aria-hidden="true" />
          <div className="container">
            <Reveal className="section-heading centered">
              <p className="eyebrow">{copy.modes.eyebrow}</p>
              <h2>{copy.modes.title}</h2>
              <p>{copy.modes.intro}</p>
            </Reveal>
            <Reveal>
              <ModeSwitcher items={copy.modes.items} shortLabels={copy.modes.shortLabels} groupLabel={copy.a11y.modeGroup} />
            </Reveal>
            <a className="section-link" href="#voce">{copy.modes.link} <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section className="voice scene scene-edge edge-hills" id="voce" data-header-theme="dark">
          <SceneBackdrop asset={assets.scenes.voice} />
          <div className="scene-veil" aria-hidden="true" />
          <Atmosphere variant="fireflies" />
          <div className="container voice-layout">
            <Reveal className="voice-visual">
              <Image
                src={assets.sections.voice.src}
                alt=""
                width={assets.sections.voice.width}
                height={assets.sections.voice.height}
                sizes="(max-width: 820px) 92vw, 660px"
                loading="lazy"
              />
            </Reveal>
            <Reveal className="section-copy voice-copy">
              <p className="eyebrow">{copy.voice.eyebrow}</p>
              <h2>{copy.voice.title}</h2>
              <p className="lead-small">{copy.voice.text}</p>
              <ul className="voice-benefits">
                <li>{copy.voice.detail}</li>
                <li>{copy.voice.privacy}</li>
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="stories scene scene-edge edge-dusk" id="storie" data-header-theme="dark">
          <div className="container">
            <Reveal className="section-heading centered">
              <p className="eyebrow">{copy.library.eyebrow}</p>
              <h2>{copy.library.title}</h2>
              <p>{copy.library.text}</p>
            </Reveal>
            <Reveal>
              <StoryWorld
                classicLabel={copy.library.classic}
                booksLabel={copy.library.books}
                freeLabel={copy.library.free}
                valuesEyebrow={copy.values.eyebrow}
                valuesTitle={copy.values.title}
                valuesText={copy.values.text}
                a11y={copy.a11y}
              />
            </Reveal>
          </div>
        </section>

        <section className="bedtime scene scene-edge edge-light-rise" id="buonanotte" data-header-theme="dark">
          <SceneBackdrop asset={assets.scenes.bedtime} />
          <div className="scene-veil" aria-hidden="true" />
          <Atmosphere variant="mixed" />
          <div className="container bedtime-layout">
            <Reveal className="section-heading centered bedtime-heading">
              <p className="eyebrow">{copy.bedtime.eyebrow}</p>
              <h2>{copy.bedtime.title}</h2>
              <p>{copy.bedtime.text}</p>
            </Reveal>
            <Reveal className="bedtime-stage">
              <Image
                src={assets.sections.bedtime.src}
                alt=""
                width={assets.sections.bedtime.width}
                height={assets.sections.bedtime.height}
                sizes="(max-width: 820px) 100vw, 900px"
                loading="lazy"
              />
            </Reveal>
          </div>
        </section>

        <section className="languages scene scene-edge edge-gallery" id="lingue" data-header-theme="light">
          <SceneBackdrop asset={assets.scenes.parents} />
          <div className="scene-veil" aria-hidden="true" />
          <div className="container languages-layout">
            <Reveal className="language-copy">
              <p className="eyebrow">{copy.languages.eyebrow}</p>
              <h2>{copy.languages.title}</h2>
              <p className="lead-small">{copy.languages.text}</p>
              <LanguageStory
                labels={copy.languages.labels}
                phrases={copy.languages.phrases}
                groupLabel={copy.a11y.languageGroup}
                activeLocale={locale}
              />
            </Reveal>
            <Reveal className="language-visual">
              <Image
                src={assets.sections.languages.src}
                alt=""
                width={assets.sections.languages.width}
                height={assets.sections.languages.height}
                sizes="(max-width: 820px) 92vw, 640px"
                loading="lazy"
              />
            </Reveal>
          </div>
        </section>

        <section className="action-parents scene scene-edge edge-night" id="genitori" data-header-theme="light">
          <div className="container parents-editorial-layout">
            <Reveal className="parents-editorial-copy">
              <p className="eyebrow">{copy.parents.eyebrow}</p>
              <h2>{copy.parents.title}</h2>
              <p className="lead-small">{copy.parents.text}</p>
              <div className="parent-benefits">
                {copy.parents.benefits.map((benefit, index) => (
                  <article className="parent-benefit" key={benefit.title}>
                    <div className="parent-benefit-icon" aria-hidden="true">
                      <Image src={parentBenefitIcons[index]} alt="" fill sizes="56px" />
                    </div>
                    <div>
                      <h3>{benefit.title}</h3>
                      <p>{benefit.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
            <Reveal className="parents-editorial-visual">
              <Image
                src={assets.sections.parents.src}
                alt=""
                width={assets.sections.parents.width}
                height={assets.sections.parents.height}
                sizes="(max-width: 820px) 92vw, 660px"
                loading="lazy"
              />
            </Reveal>
          </div>
        </section>

        <section className="final-cta scene" id="scarica" data-header-theme="dark">
          <SceneBackdrop asset={assets.scenes.final} parallax />
          <div className="scene-veil" aria-hidden="true" />
          <Atmosphere variant="stars" />
          <span className="sr-only">{copy.a11y.finalCaption}</span>
          <div className="container final-inner">
            <Reveal className="final-copy">
              <p className="eyebrow">{copy.final.eyebrow}</p>
              <h2>{copy.final.title}</h2>
              <p>{copy.final.text}</p>
              <StoreBadges
                locale={locale}
                appStoreLabel={copy.a11y.appStoreLabel}
                appStoreAlt={copy.a11y.appStoreAlt}
                playStoreLabel={copy.a11y.playStoreLabel}
                playStoreSoon={copy.a11y.playStoreSoon}
              />
              <strong>{copy.final.closing}</strong>
            </Reveal>
            <Reveal className="final-stage">
              <Image
                src={assets.sections.finalCta.src}
                alt=""
                width={assets.sections.finalCta.width}
                height={assets.sections.finalCta.height}
                sizes="(max-width: 820px) 100vw, 1000px"
                loading="lazy"
              />
            </Reveal>
          </div>
        </section>
      </main>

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
            <a href="https://fiabella.vercel.app/privacy.html">{copy.footer.privacy}</a>
            <a href="mailto:pugliaprint@gmail.com">{copy.footer.contact}</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
