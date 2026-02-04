import BaseLayout from "@/templates/baseLayout";
import type { NextPage } from "next";

const Gallery: NextPage = () => {
  return (
    <BaseLayout title="Galeria de Imagens">
      <ul>
        <li>Imagem 1</li>
        <li>Imagem 2</li>
        <li>Imagem 3</li>
      </ul>
    </BaseLayout>
  );
};

export default Gallery;
