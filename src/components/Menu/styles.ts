import styled, { css } from "styled-components";

interface MenuProps {
  isOpen: boolean;
}

export const Wrapper = styled.div<MenuProps>`
  ${({ theme, isOpen }) => css`
    .icon-container {
      color: ${theme.colors.primary};
      font-size: 3rem;
      cursor: pointer;
      z-index: ${theme.layers.menu};
    }

    .menu-nav {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100vh;
      background-color: ${theme.colors.black};
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease-in-out;
      z-index: ${theme.layers.menu - 1};

      ul {
        list-style: none;
        text-align: center;
      }

      li {
        margin: 2rem 0;
      }

      a {
        color: ${theme.colors.white};
        font-size: ${theme.fontSizes[4]};
        text-decoration: none;

        &:hover {
          color: ${theme.colors.primary};
        }
      }
    }

    ${
      isOpen &&
      css`
        .menu-nav {
          opacity: 1;
          pointer-events: all;
        }
      `
    }
  `}
`;