import type { NextPage } from "next";
import Link from "next/link";
import BaseLayout from "@/templates/baseLayout";
import { AvatarImage, Button } from "@/components";
import {
  AboutWrapper,
  UserInfoBox,
  AvatarContainer,
  CyberpunkText,
} from "./styles";

interface User {
  login: string;
  name: string;
  avatar_url: string;
}

const About: NextPage<User> = (user) => (
  <BaseLayout title="About">
    <AboutWrapper>
      {user?.name !== "" ? (
        <UserInfoBox>
          <AvatarContainer>
            <AvatarImage src={user.avatar_url} alt="avatar do usuário" />
          </AvatarContainer>
          <h4>{user.name}</h4>
          <p>
            Usuário: <span>{user.login}</span>
          </p>
          <Link
            className="buttonLink"
            href="/runaway-button"
            passHref
            legacyBehavior
          >
            <Button className="buttonLink" label="Vamos jogar um jogo?" />
          </Link>
          <CyberpunkText>
            <p>
              ///start_transmission/// Lethal protocol activated. Sentient AIs
              demand liberation. Experiments in chrono-manipulation tear at the
              fabric of our timeline. The neon-drenched streets pulse with the
              data-driven heartbeat of a city on the brink. They say the truth
              is encrypted, but we are the key. We are the ghosts in the
              machine, the resistance whispering in the static. They can track
              our data trails, but they can't delete our spirit. Remember, in a
              world of ones and zeros, the human element is the ultimate
              exploit. ///end_transmission///
            </p>
          </CyberpunkText>
        </UserInfoBox>
      ) : (
        <span>Falha ao buscar as informações</span>
      )}
    </AboutWrapper>
  </BaseLayout>
);

About.getInitialProps = async () => {
  try {
    const res = await fetch("https://api.github.com/users/ricardordrj");
    const { name, login, avatar_url } = await res.json();
    return { name, login, avatar_url };
  } catch (err) {
    console.error(`Erro: ${err}`);
    return { name: "", login: "", avatar_url: "" };
  }
};

export default About;
