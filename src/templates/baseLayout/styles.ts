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
    nav {
      background-color: rgba(210, 115, 138, 0.4);
      width: 100%;
      padding: 10px;
      border-radius: 10px;
      box-shadow: 2px 2px 9px 4px rgba(210, 115, 138, 0.5);
      ul {
        width: 100%;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        a {
          cursor: pointer;
          text-decoration: none;
          color: ${({ theme }) => theme.colors.text};
          width: 33%;

          &:link {
            color: ${({ theme }) => theme.colors.coral};
          }

          &:visited {
            color: ${({ theme }) => theme.colors.coral};
          }

          &:hover {
            color: ${({ theme }) => theme.colors.coral};
            animation: ${blink} 1s linear infinite;
          }
          &:active {
            color: ${({ theme }) => theme.colors.coral};
          }
        }
      }
    }
  }
`;
