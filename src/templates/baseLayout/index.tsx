import React from "react";
import Link from "next/link";
import { BlackBox, Wrapper } from "./styles";
import { theme } from "../../../styles/theme";
import { ThemeProvider } from "../../../styles/styled-components";
import { GlobalStyles } from "../../../styles/global";

interface LayoutProps {
  title?: string;
  children: React.ReactNode;
}

const BaseLayout = ({ title, children }: LayoutProps) => (
  <ThemeProvider theme={theme}>
    <GlobalStyles />
    <Wrapper role="root">
      <BlackBox data-testid="parent">
        <header>
          <h1>
            <Link href="/">
              {title ? title : `⌈ Wired Site For Weird People ⌋`}
            </Link>
          </h1>
        </header>
        <main data-testid="children">{children}</main>
        <footer>
          <nav>
            <ul>
              <Link href="/">
                <a>
                  <li>Home</li>
                </a>
              </Link>
              <Link href="/about">
                <a>
                  <li>About</li>
                </a>
              </Link>
              <Link href="/gallery">
                <a>
                  <li>Gallery</li>
                </a>
              </Link>
            </ul>
          </nav>
        </footer>
      </BlackBox>
    </Wrapper>
  </ThemeProvider>
);

export default BaseLayout;
