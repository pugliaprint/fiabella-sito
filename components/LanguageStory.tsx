const cardOrder = ["it", "en", "fr", "es"] as const;

export function LanguageStory({
  labels,
  phrases,
}: {
  labels: Record<string, string>;
  phrases: Record<string, string>;
}) {
  const keys = cardOrder.filter((key) => key in labels);

  return (
    <ul className="language-cards" aria-label="Le quattro lingue disponibili">
      {keys.map((key, index) => (
        <li className={`language-card language-card-${index}`} key={key}>
          <span className="language-card-name" lang={key}>
            {labels[key]}
          </span>
          <p className="language-card-phrase" lang={key}>
            “{phrases[key]}”
          </p>
        </li>
      ))}
    </ul>
  );
}
