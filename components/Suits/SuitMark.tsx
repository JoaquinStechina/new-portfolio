import type { Suit } from "@/src/types/ProjectProps";

const PATHS: Record<Suit, string> = {
  // A window with its title bar
  frontend:
    "M5 3h14a3 3 0 0 1 3 3v1.6H2V6a3 3 0 0 1 3-3ZM2 10h20v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-8Z",
  // Three stacked slabs
  backend:
    "M4.5 2.5h15a2 2 0 0 1 2 2v1.8a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2V4.500a2 2 0 0 1 2-2Zm0 6.6h15a2 2 0 0 1 2 2v1.800a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-1.800a2 2 0 0 1 2-2Zm0 6.600h15a2 2 0 0 1 2 2v1.800a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-1.800a2 2 0 0 1 2-2Z",
  // A pen nib
  design:
    "M12 1.500 19.500 13 15.600 19H13V13.900a2.200 2.200 0 1 0-2 0V19H8.400L4.500 13 12 1.500ZM8 20.600h8V23H8v-2.400Z",
};

export const SUIT_NAMES: Record<Suit, string> = {
  frontend: "Frontend",
  backend: "Backend",
  design: "Design",
};

const SuitMark: React.FC<{ suit: Suit; className?: string }> = ({
  suit,
  className,
}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path fillRule="evenodd" d={PATHS[suit]} />
  </svg>
);

export default SuitMark;
