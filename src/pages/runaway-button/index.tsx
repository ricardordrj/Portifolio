import type { NextPage } from "next";
import { useState, useRef, MouseEvent } from "react";
import Image from "next/image";
import BaseLayout from "@/templates/baseLayout";
import {
  ButtonWrapper,
  RunawayButton,
  GameWrapper,
  Title,
  WinMessage,
} from "./styles";
import { Button } from "@/components";

const RunawayButtonPage: NextPage = () => {
  const [position, setPosition] = useState({ top: "50%", left: "50%" });
  const [gameStatus, setGameStatus] = useState<"running" | "won">("running");
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleMouseOver = (event: MouseEvent<HTMLButtonElement>) => {
    if (gameStatus === "won" || !buttonRef.current) return;

    const buttonRect = buttonRef.current.getBoundingClientRect();
    const wrapperRect =
      buttonRef.current.parentElement!.getBoundingClientRect();

    const buttonX = buttonRect.left + buttonRect.width / 2;
    const buttonY = buttonRect.top + buttonRect.height / 2;

    let newLeft = buttonRect.left;
    let newTop = buttonRect.top;

    const randomDirection = Math.random();
    const randomDistance = Math.random() * 100 + 50; // 50 to 150

    if (randomDirection > 0.5) {
      if (event.clientX > buttonX) {
        newLeft = buttonRect.left - randomDistance;
      } else {
        newLeft = buttonRect.left + randomDistance;
      }
    } else {
      if (event.clientY > buttonY) {
        newTop = buttonRect.top - randomDistance;
      } else {
        newTop = buttonRect.top + randomDistance;
      }
    }

    if (newLeft < wrapperRect.left)
      newLeft = wrapperRect.right - buttonRect.width;
    if (newLeft + buttonRect.width > wrapperRect.right)
      newLeft = wrapperRect.left;
    if (newTop < wrapperRect.top)
      newTop = wrapperRect.bottom - buttonRect.height;
    if (newTop + buttonRect.height > wrapperRect.bottom)
      newTop = wrapperRect.top;

    setPosition({
      top: `${newTop - wrapperRect.top}px`,
      left: `${newLeft - wrapperRect.left}px`,
    });
  };

  const handleWin = () => {
    setGameStatus("won");
  };

  const handleRestart = () => {
    setGameStatus("running");
    setPosition({ top: "50%", left: "50%" });
  };

  const imageSrc =
    gameStatus === "running" ? "/luizboca.gif" : "/luizboca.jpeg";

  return (
    <BaseLayout title="Botão Fujão">
      <GameWrapper>
        <Title>bora jogar um mini game meo</Title>
        <Image src={imageSrc} alt="game gif" width={200} height={200} />
        <ButtonWrapper>
          {gameStatus === "running" ? (
            <RunawayButton
              ref={buttonRef}
              style={{ top: position.top, left: position.left }}
              onMouseOver={handleMouseOver}
              onClick={handleWin}
            >
              Clique em mim
            </RunawayButton>
          ) : (
            <WinMessage>
              <p>Você conseguiu!</p>
              <Button onClick={handleRestart}>Reiniciar</Button>
            </WinMessage>
          )}
        </ButtonWrapper>
      </GameWrapper>
    </BaseLayout>
  );
};

export default RunawayButtonPage;
