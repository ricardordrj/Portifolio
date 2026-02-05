import styled, { keyframes } from "styled-components";

const flicker = keyframes`
  0%, 18%, 22%, 25%, 53%, 57%, 100% {
    text-shadow:
      0 0 4px ${({ theme }) => theme.colors.white},
      0 0 11px ${({ theme }) => theme.colors.white},
      0 0 19px ${({ theme }) => theme.colors.white},
      0 0 40px ${({ theme }) => theme.colors.coral},
      0 0 80px ${({ theme }) => theme.colors.coral},
      0 0 90px ${({ theme }) => theme.colors.coral},
      0 0 100px ${({ theme }) => theme.colors.coral},
      0 0 150px ${({ theme }) => theme.colors.coral};
  }
  20%, 24%, 55% {
    text-shadow: none;
  }
`;

export const ErrorWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: ${({ theme }) => theme.colors.black};
  color: ${({ theme }) => theme.colors.white};
  font-family: "Courier New", Courier, monospace;
`;

export const ErrorMessage = styled.div`
  text-align: center;
  border: 2px solid ${({ theme }) => theme.colors.coral};
  padding: 2rem 4rem;
  box-shadow: 0 0 20px ${({ theme }) => theme.colors.coral};
  margin-top: 2rem;

  h1 {
    font-size: 6rem;
    color: ${({ theme }) => theme.colors.coral};
    animation: ${flicker} 1.5s infinite linear;
  }

  h2 {
    font-size: 2rem;
    color: ${({ theme }) => theme.colors.coral};
  }

  p {
    font-size: 1.2rem;
  }
`;
