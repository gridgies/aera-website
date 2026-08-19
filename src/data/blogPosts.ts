export interface BlogPost {
  slug: string;
  title: string;
  edition: string;
  category: string;
  date: string;
  readingTime: number;
  excerpt: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "august-2026",
    title: "Warum Frauen ihre Gesundheitsfragen lieber Reddit stellen als ihrer Ärztin",
    edition: "August 2026",
    category: "Monatlicher Überblick",
    date: "2026-08-19",
    readingTime: 7,
    excerpt:
      "Frauen-Subreddits wachsen im dreistelligen Bereich, GLP-1 wirkt weit über die Abnehmspritze hinaus, und Energie schlägt Gewicht als drängendstes Anliegen: Was im August 2026 die Debatte um Frauengesundheit prägt.",
  },
  {
    slug: "juli-2026",
    title: "Wechseljahre: Die Zone of Chaos erreicht die Politik",
    edition: "Juli 2026",
    category: "Monatlicher Überblick",
    date: "2026-07-21",
    readingTime: 7,
    excerpt:
      "Der Bund startet einen Dialogprozess zu den Wechseljahren, Ärzt:innenverbände sprechen von der 'Zone of Chaos', und KI-Femtech erzielt dreifache Bewertungen: Was im Juli 2026 die Debatte um Frauengesundheit prägt.",
  },
  {
    slug: "mai-2026",
    title: "Was sich gerade in der Frauengesundheit verändert",
    edition: "Mai 2026",
    category: "Monatlicher Überblick",
    date: "2026-05-05",
    readingTime: 7,
    excerpt:
      "HRT-Revolution, Menstruationsgesundheits-Monat, Femtech-Boom und Menopause als Gehirnfrage: Was im Mai 2026 die Debatte um Frauengesundheit prägt.",
  },
];
