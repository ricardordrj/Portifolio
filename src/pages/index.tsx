import type { NextPage } from "next";
import BaseLayout from "../templates/baseLayout";

const Home: NextPage = () => {
  return (
    <BaseLayout headTitle="Home | Ricardo">
      <div>
        <h1>Olá Mundo</h1>
      </div>
    </BaseLayout>
  );
};

export default Home;
