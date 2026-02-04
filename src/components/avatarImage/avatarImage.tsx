import { RoundedImage } from "./styles";

interface AvatarImageProps {
  src: string;
  alt: string;
}

const AvatarImage = ({ src, alt }: AvatarImageProps) => (
  <RoundedImage src={src} alt={alt} width={500} height={500} />
);

export default AvatarImage;
