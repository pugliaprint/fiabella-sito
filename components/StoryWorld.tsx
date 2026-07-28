"use client";

import Image from "next/image";
import { type KeyboardEvent, useRef, useState } from "react";
import { classicStories, illustratedBooks, valueStories } from "@/data/stories";
import { Character } from "./Character";
import { assets } from "@/data/assets";

type StoryWorldProps = {
  classicLabel: string;
  booksLabel: string;
  freeLabel: string;
  valuesEyebrow: string;
  valuesTitle: string;
  valuesText: string;
  a11y: {
    storyTabsGroup: string;
    storyActionsGroup: string;
    storyPrev: string;
    storyNext: string;
    princessStage: string;
    storyCoverAlt: string;
    valuesActionsGroup: string;
    valuesPrev: string;
    valuesNext: string;
  };
};

export function StoryWorld({
  classicLabel,
  booksLabel,
  freeLabel,
  valuesEyebrow,
  valuesTitle,
  valuesText,
  a11y,
}: StoryWorldProps) {
  const [category, setCategory] = useState<"classic" | "book">("classic");
  const stories = category === "classic" ? classicStories : illustratedBooks;
  const rail = useRef<HTMLDivElement>(null);
  const valuesRail = useRef<HTMLDivElement>(null);
  const categories = ["classic", "book"] as const;

  const selectCategory = (next: "classic" | "book") => {
    setCategory(next);
    requestAnimationFrame(() => document.getElementById(`story-tab-${next}`)?.focus());
  };

  const handleTabKeys = (event: KeyboardEvent<HTMLButtonElement>, current: "classic" | "book") => {
    const currentIndex = categories.indexOf(current);
    let next: "classic" | "book" | undefined;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = categories[(currentIndex + 1) % categories.length];
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = categories[(currentIndex - 1 + categories.length) % categories.length];
    } else if (event.key === "Home") {
      next = categories[0];
    } else if (event.key === "End") {
      next = categories[categories.length - 1];
    }

    if (next) {
      event.preventDefault();
      selectCategory(next);
    }
  };

  const moveRail = (direction: number) => {
    const node = rail.current;
    if (!node) return;
    node.scrollBy({ left: direction * node.clientWidth * 0.78, behavior: "smooth" });
  };

  const moveValuesRail = (direction: number) => {
    const node = valuesRail.current;
    if (!node) return;
    const card = node.querySelector<HTMLElement>(".value-story");
    const gap = parseFloat(getComputedStyle(node).columnGap || "0") || 0;
    const step = card ? card.getBoundingClientRect().width + gap : node.clientWidth * 0.33;
    node.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className="story-world">
      <div className="story-tabs" role="tablist" aria-label={a11y.storyTabsGroup}>
        <button
          id="story-tab-classic"
          type="button"
          role="tab"
          aria-selected={category === "classic"}
          aria-controls="story-rail"
          tabIndex={category === "classic" ? 0 : -1}
          onClick={() => setCategory("classic")}
          onKeyDown={(event) => handleTabKeys(event, "classic")}
        >
          {classicLabel}
        </button>
        <button
          id="story-tab-book"
          type="button"
          role="tab"
          aria-selected={category === "book"}
          aria-controls="story-rail"
          tabIndex={category === "book" ? 0 : -1}
          onClick={() => setCategory("book")}
          onKeyDown={(event) => handleTabKeys(event, "book")}
        >
          {booksLabel}
        </button>
      </div>

      <div
        id="story-rail"
        className="story-rail"
        ref={rail}
        role="tabpanel"
        aria-labelledby={`story-tab-${category}`}
        aria-label={category === "classic" ? classicLabel : booksLabel}
        tabIndex={0}
      >
        {stories.map((story, index) => (
          <article className={`story-card ${index === 2 ? "is-featured" : ""}`} key={story.id}>
            <div className="story-cover">
              <Image
                src={story.cover}
                alt={`${a11y.storyCoverAlt} ${story.title}`}
                fill
                sizes="(max-width: 620px) 140px, 220px"
              />
              {story.free && <span>{freeLabel}</span>}
            </div>
            <h3>{story.title}</h3>
          </article>
        ))}
      </div>
      <div className="story-actions" aria-label={a11y.storyActionsGroup}>
        <button type="button" onClick={() => moveRail(-1)} aria-label={a11y.storyPrev}>←</button>
        <button type="button" onClick={() => moveRail(1)} aria-label={a11y.storyNext}>→</button>
      </div>

      <div className="princess-stage" aria-label={a11y.princessStage}>
        <Image className="ground-image ground-meadow" src={assets.grounds.meadow} alt="" fill sizes="420px" />
        <div className="princess-character"><Character name="princesses" sizes="360px" /></div>
      </div>

      <section className="values-block" aria-labelledby="values-title">
        <div className="values-copy">
          <p className="eyebrow">{valuesEyebrow}</p>
          <h2 id="values-title">{valuesTitle}</h2>
          <p>{valuesText}</p>
        </div>
        <div className="values-rail" aria-label={a11y.valuesActionsGroup}>
          <div className="values-grid" ref={valuesRail} tabIndex={0}>
            {valueStories.map((item) => (
              <article className="value-story" key={item.value}>
                <div className="value-cover">
                  <Image
                    src={item.cover}
                    alt={`${a11y.storyCoverAlt} ${item.story}`}
                    fill
                    sizes="(max-width: 620px) 82vw, (max-width: 820px) 44vw, 280px"
                  />
                </div>
                <h3>{item.value}</h3>
                <p>{item.story}</p>
              </article>
            ))}
          </div>
          <button
            type="button"
            className="values-nav values-nav-prev"
            onClick={() => moveValuesRail(-1)}
            aria-label={a11y.valuesPrev}
          >
            ←
          </button>
          <button
            type="button"
            className="values-nav values-nav-next"
            onClick={() => moveValuesRail(1)}
            aria-label={a11y.valuesNext}
          >
            →
          </button>
        </div>
      </section>
    </div>
  );
}
