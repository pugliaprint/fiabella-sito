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

export function HomePage({ copy }: { copy: Copy }) {
  return (
    <>
      <Header nav={copy.nav} />
      <main>
        <section className="hero scene scene-edge edge-meadow" id="hero" data-header-theme="dark">
          <SceneBackdrop asset={assets.scenes.hero} priority parallax />
          <span className="sr-only">Il castello di Fiabella al crepuscolo</span>
          <div className="scene-veil" aria-hidden="true" />
          <Atmosphere variant="mixed" />
          <div className="container hero-grid">
            <Reveal className="hero-copy">
              <p className="eyebrow">{copy.hero.eyebrow}</p>
              <h1>{copy.hero.title}</h1>
              <p className="lead">{copy.hero.subtitle}</p>
              <p className="age-note">{copy.hero.age}</p>
              <StoreBadges />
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
          <a className="scroll-cue" href="#come-funziona" aria-label="Scopri come funziona Fiabella"><span /></a>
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
            <Reveal><ModeSwitcher items={copy.modes.items} /></Reveal>
            <a className="section-link" href="#voce">{copy.modes.link} <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section className="voice scene scene-edge edge-hills" id="voce" data-header-theme="dark">
          <SceneBackdrop asset={assets.scenes.voice} />
          <div className="scene-veil" aria-hidden="true" />
          <Atmosphere variant="fireflies" />
          <div className="container voice-layout">
            <Reveal className="voice-visual">
              <div className="promo-panel">
                <AssetFrame asset={assets.promos.recording} sizes="(max-width: 820px) 94vw, 720px" />
              </div>
              <div className="voice-fiocco">
                <Character name="fiocco" sizes="150px" />
              </div>
              <div className="voice-signal" aria-hidden="true">
                {Array.from({ length: 9 }, (_, index) => <i key={index} />)}
              </div>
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
                valuesTitle={copy.values.title}
                valuesText={copy.values.text}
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
              <div className="bedtime-promo">
                <AssetFrame asset={assets.promos.bedtime} sizes="(max-width: 820px) 94vw, 880px" />
              </div>
              <div className="bedtime-ground">
                <Ground src={assets.grounds.stage} sizes="980px" />
              </div>
              <div className="bedtime-character bedtime-guizzino"><Character name="guizzino" sizes="145px" /></div>
              <div className="bedtime-character bedtime-lina"><Character name="lina" sizes="145px" /></div>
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
            </Reveal>
            <Reveal>
              <LanguageStory labels={copy.languages.labels} phrases={copy.languages.phrases} />
            </Reveal>
            <Reveal className="language-stage">
              <div className="language-ground">
                <Ground src={assets.grounds.meadow} sizes="560px" />
              </div>
              <div className="language-character"><Character name="gaiaLucyGioia" sizes="500px" /></div>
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
              <div className="parent-main-promo">
                <AssetFrame asset={assets.promos.stories} sizes="(max-width: 820px) 94vw, 680px" />
              </div>
              <div className="parent-stella-stage" aria-label="Stella sulla piattaforma magica">
                <div className="parent-stella-ground">
                  <Ground src={assets.grounds.twilight} sizes="230px" />
                </div>
                <div className="parent-stella-character"><Character name="stella" sizes="84px" /></div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="final-cta scene" id="scarica" data-header-theme="dark">
          <SceneBackdrop asset={assets.scenes.final} parallax />
          <div className="scene-veil" aria-hidden="true" />
          <Atmosphere variant="stars" />
          <span className="sr-only">Guizzino, Nocciolina, Fiocco, Lina, Stella e le sei principesse davanti al castello di Fiabella sotto un cielo stellato</span>
          <div className="container final-inner">
            <Reveal className="final-copy">
              <p className="eyebrow">{copy.final.eyebrow}</p>
              <h2>{copy.final.title}</h2>
              <p>{copy.final.text}</p>
              <StoreBadges />
              <strong>{copy.final.closing}</strong>
            </Reveal>
            <Reveal className="final-stage">
              <div className="final-ground">
                <Ground src={assets.grounds.stage} sizes="1080px" />
              </div>
              <div className="final-cast">
                <div className="final-character final-guizzino"><Character name="guizzino" sizes="125px" /></div>
                <div className="final-character final-nocciolina"><Character name="nocciolina" sizes="125px" /></div>
                <div className="final-character final-fiocco"><Character name="fiocco" sizes="135px" /></div>
                <div className="final-character final-lina"><Character name="lina" sizes="115px" /></div>
                <div className="final-character final-stella"><Character name="stella" sizes="110px" /></div>
                <div className="final-character final-princesses"><Character name="princesses" sizes="330px" /></div>
              </div>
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
          <p>{copy.footer.copyright}</p>
          <nav aria-label="Link nel piè di pagina">
            <a href="https://fiabella.vercel.app/privacy.html">{copy.footer.privacy}</a>
            <a href="mailto:pugliaprint@gmail.com">{copy.footer.contact}</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
