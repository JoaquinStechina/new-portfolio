import SvgIcon from "@/components/ui/svgIcon";
import { SVGProps } from "@/src/types/SVGProps";

const Figma: React.FC<SVGProps> = ({ height, width, size }) => (
  <SvgIcon viewBox="0 0 24 36" height={height} width={width} size={size}>
    <path fill="#F24E1E" d="M6 0h6v12H6A6 6 0 0 1 6 0z" />
    <path fill="#FF7262" d="M12 0h6a6 6 0 0 1 0 12h-6z" />
    <path fill="#A259FF" d="M6 12h6v12H6a6 6 0 0 1 0-12z" />
    <path fill="#1ABCFE" d="M12 18a6 6 0 1 1 12 0 6 6 0 0 1-12 0z" />
    <path fill="#0ACF83" d="M6 24h6v6a6 6 0 1 1-6-6z" />
  </SvgIcon>
);

export default Figma;
