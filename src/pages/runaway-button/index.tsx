import type { NextPage } from "next";
import { useState, useRef, MouseEvent } from "react";
import BaseLayout from "@/templates/baseLayout";
import { ButtonWrapper, RunawayButton } from "./styles";

const RunawayButtonPage: NextPage = () => {
  const [position, setPosition] = useState({ top: "50%", left: "50%" });
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleMouseOver = (event: MouseEvent<HTMLButtonElement>) => {
    if (buttonRef.current) {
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
        // Move horizontally
        if (event.clientX > buttonX) {
          newLeft = buttonRect.left - randomDistance;
        } else {
          newLeft = buttonRect.left + randomDistance;
        }
      } else {
        // Move vertically
        if (event.clientY > buttonY) {
          newTop = buttonRect.top - randomDistance;
        } else {
          newTop = buttonRect.top + randomDistance;
        }
      }


      // Ensure the button stays within the wrapper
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
    }
  };

  return (
    <BaseLayout title="Botão Fujão">
      <ButtonWrapper>
        <RunawayButton
          ref={buttonRef}
          style={{ top: position.top, left: position.left }}
          onMouseOver={handleMouseOver}
        >
          Clique em mim
        </RunawayButton>
      </ButtonWrapper>
    </BaseLayout>
  );
};

export default RunawayButtonPage;
