export type Suit = "frontend" | "backend" | "design";

export type Foil = "rays" | "bars" | "shards" | "waves" | "confetti";

export interface Project {
  id: string;
  name: string;
  /** Public repository. Null when visitors cannot open it. */
  link: string | null;
  /** Live site, when there is one. */
  demo: string | null;
  description: string;
  /** One line for the front of the card. */
  summary: string;
  technologies: string[];
  suits: Suit[];
  /** Card stock: a light or mid colour, dark ink is printed on it. */
  color: string;
  foil: Foil;
  imageLink: string;
  imageAlt: string;
  /** The picture is a drawing, not a capture: the card says so. */
  illustration?: boolean;
  /** CSS object-position, when the top left corner is not the best crop. */
  imagePosition?: string;
}
