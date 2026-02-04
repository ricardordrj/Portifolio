import styled, { keyframes } from "styled-components";

const blink = keyframes`
  50% {color: ${({ theme }) => theme.colors.black};}
  50% {color: ${({ theme }) =>
    theme.colors.coral};text-shadow: ${({ theme }) =>
  theme.colors.coral} 1px 4px 5px;}
  100% {color: ${({ theme }) =>
    theme.colors.text};text-shadow: ${({ theme }) =>
  theme.colors.text} 1px 1px 6px;}
`;

export const AboutWrapper = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 2rem;
  color: ${({ theme }) => theme.colors.text};
  font-family: "Courier New", Courier, monospace;
`;

export const UserInfoBox = styled.div`
  border: 2px solid ${({ theme }) => theme.colors.coral};
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 0 15px rgba(210, 115, 138, 0.5),
    inset 0 0 10px rgba(210, 115, 138, 0.3);
  text-align: center;
  background-color: rgba(0, 0, 0, 0.3);
  width: 80%;
  max-width: 600px;

  h4 {
    font-size: 2em;
    color: ${({ theme }) => theme.colors.coral};
    text-shadow: ${({ theme }) => theme.colors.coral} 1px 2px 5px;
    margin-bottom: 1rem;
    animation: ${blink} 3s linear infinite;
  }

  p {
    font-size: 1.2em;
    margin-top: 1rem;

    span {
      color: ${({ theme }) => theme.colors.white};
      background-color: ${({ theme }) => theme.colors.coral};
      padding: 2px 6px;
      border-radius: 4px;
    }
  }
`;

export const AvatarContainer = styled.div`
  margin-bottom: 1.5rem;
  border: 4px solid ${({ theme }) => theme.colors.text};
  border-radius: 50%;
  padding: 5px;
  display: inline-block;
  box-shadow: 0 0 20px rgba(193, 180, 146, 0.6);
  animation: ${blink} 5s linear infinite reverse;
`;

export const CyberpunkText = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.green};
  background: ${({ theme }) => theme.colors.black};
  padding: 1rem;
  margin-top: 2rem;
  font-family: "Courier New", Courier, monospace;
  color: ${({ theme }) => theme.colors.green};
  text-shadow: 0 0 5px ${({ theme }) => theme.colors.green};
  font-size: 1.1em;
  line-height: 1.5;
  white-space: pre-wrap;
  word-wrap: break-word;

  p::after {
    content: "_";
    animation: ${blink} 1s step-end infinite;
  }
`;
