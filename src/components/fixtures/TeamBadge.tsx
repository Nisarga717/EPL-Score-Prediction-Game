export function TeamBadge({ code, shortName }: { code: number; shortName: string }) {
    const url = `https://resources.premierleague.com/premierleague/badges/70/t${code}.png`;
    return (
      <img
        src={url}
        alt={`${shortName} crest`}
        width={28}
        height={28}
        className="h-7 w-7 object-contain"
        loading="lazy"
      />
    );
  }