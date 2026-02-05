import styled from "styled-components";
import Button from "@/components/Button";

export const GameWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  padding: 2rem;
`;

export const Title = styled.h1`
  font-size: 2.5rem;
  color: ${({ theme }) => theme.colors.coral};
  text-align: center;
`;

export const ButtonWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 800px;
  height: 50vh;
  border: 2px dashed ${({ theme }) => theme.colors.coral};
  border-radius: 10px;
`;

export const RunawayButton = styled(Button)`
  position: absolute;
  transform: translate(-50%, -50%);
  transition: top 0.3s ease, left 0.3s ease, box-shadow 0.3s ease;
`;

export const WinMessage = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  color: ${({ theme }) => theme.colors.white};
  font-size: 1.5rem;
  height: 100%;
`;
