"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { promoAssets } from "@/data/assets";
import { AssetFrame } from "./AssetFrame";

export function PromoCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((index: number, behavior: ScrollBehavior = "smooth") => {
    const next = (index + promoAssets.length) % promoAssets.length;
    const node = track.current;
    const item = node?.children.item(next) as HTMLElement | null;
    if (node && item) {
      node.scrollTo({
        left: item.offsetLeft - (node.clientWidth - item.offsetWidth) / 2,
        behavior,
      });
    }
    setActive(next);
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((current) => {
      const next = (current + 1) % promoAssets.length;
      const node = track.current;
      const item = node?.children.item(next) as HTMLElement | null;
      if (node && item) {
        node.scrollTo({ left: item.offsetLeft - (node.clientWidth - item.offsetWidth) / 2, behavior: "smooth" });
      }
      return next;
    }), 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const syncActive = () => {
    const node = track.current;
    if (!node) return;
    const center = node.scrollLeft + node.clientWidth / 2;
    const cards = Array.from(node.children) as HTMLElement[];
    const closest = cards.reduce(
      (best, card, index) => {
        const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
        return distance < best.distance ? { index, distance } : best;
      },
      { index: 0, distance: Number.POSITIVE_INFINITY },
    );
    setActive(closest.index);
  };

  return (
    <div
      className="promo-carousel"
      id="promo-carousel"
      role="region"
      aria-roledescription="carosello"
      aria-label="Fiabella in azione"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") goTo(active - 1);
        if (event.key === "ArrowRight") goTo(active + 1);
      }}
    >
      <div className="carousel-actions">
        <button type="button" onClick={() => goTo(active - 1)} aria-label="Grafica precedente">←</button>
        <span aria-live="polite">{active + 1} / {promoAssets.length}</span>
        <button type="button" onClick={() => goTo(active + 1)} aria-label="Grafica successiva">→</button>
      </div>
      <div className="promo-track" ref={track} tabIndex={0} onScroll={syncActive}>
        {promoAssets.map((asset, index) => (
          <article
            className={`promo-card ${index === active ? "is-active" : ""}`}
            aria-label={`${index + 1} di ${promoAssets.length}: ${asset.label}`}
            key={asset.src}
          >
            <AssetFrame asset={asset} sizes="(max-width: 820px) 92vw, 940px" />
          </article>
        ))}
      </div>
      <div className="carousel-dots" aria-label="Seleziona una grafica">
        {promoAssets.map((asset, index) => (
          <button
            type="button"
            key={asset.src}
            className={index === active ? "is-active" : ""}
            aria-label={`Vai a ${asset.label}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </div>
  );
}
