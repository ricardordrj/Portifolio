import type { NextPage } from "next";
import Image from "next/image";
import BaseLayout from "@/templates/baseLayout";
import { ErrorWrapper, ErrorMessage } from "./404.styles";

const Error404: NextPage = () => (
  <BaseLayout>
    <ErrorWrapper>
      <Image src="/luizboca.jpeg" alt="Luiz" width={256} height={173} />
      <ErrorMessage>
        <h1>404</h1>
        <h2>// RED_ALERT //</h2>
        <p>
          Signal lost. The requested data stream has been corrupted or is
          otherwise inaccessible. A retrieval drone has been dispatched to your
          last known coordinates. Do not resist.
        </p>
        <p>// END_TRANSMISSION //</p>
      </ErrorMessage>
    </ErrorWrapper>
  </BaseLayout>
);

export default Error404;
