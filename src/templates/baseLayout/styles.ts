import styled, { keyframes } from "styled-components";

const blink = keyframes`
  50% {color: ${({ theme }) => theme.colors.black};}
  50% {color:${({ theme }) =>
    theme.colors.coral};text-shadow:${({ theme }) =>
  theme.colors.coral} 1px 4px 5px;}
  100% {color:${({ theme }) =>
    theme.colors.text};text-shadow:${({ theme }) =>
  theme.colors.text} 1px 1px 6px;}
`;

export const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const BlackBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  background-color: ${({ theme }) => theme.colors.black};
  width: 80%;
  min-height: calc(100vh - 60px);
  padding: 15px;
  border-radius: 10px;
  box-shadow: ${({ theme }) => theme.colors.black} 0px 5px 10px;
  text-align: center;
  margin-top: 15px;

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
  }

  h1 {
    font-size: 3em;
    animation: ${blink} 2s linear infinite;
    a {
      text-decoration: none;
      color: ${({ theme }) => theme.colors.coral};
      &:hover {
        color: ${({ theme }) => theme.colors.danger};
      }
    }
  }
  footer {
    width: 80%;
    display: flex;
    margin-bottom: 2%;
    margin-top: auto;
  }
`;
