import Head from "next/head";
import React from "react";
import { BlackBox, Wrapper } from "./styles";
import { theme } from "@/styles/theme";
import { ThemeProvider } from "@/styles/styled-components";
import { GlobalStyles } from "@/styles/global";
import Menu from "@/components/Menu";
import Link from "next/link";

interface LayoutProps {
  /**
   * Título da página que aparece na aba do navegador.
   */
  headTitle?: string;
  /**
   * Título da página que aparece no header.
   * Se não for fornecido, o header não é exibido.
   */
  title?: string;
  /**
   * Define se o título padrão deve ser exibido no header.
   * Valor padrão: true
   */
  defaultTitle?: boolean;
  /**
   * Conteúdo principal do layout.
   * Geralmente são os componentes da página.
   */
  children: React.ReactNode;
}

/**
 * Layout base do site.
 *
 * - Fornece tema e estilos globais.
 * - Inclui header, main e footer.
 * - Usa `defaultTitle` para mostrar o título padrão.
 * - O `title` tem prioridade
 *
 * @param {LayoutProps} props Propriedades do componente
 * @returns JSX.Element
 */
const BaseLayout = ({
  headTitle,
  title,
  defaultTitle = false,
  children,
}: LayoutProps) => (
  <ThemeProvider theme={theme}>
    <GlobalStyles />
    <Head>
      <title>{headTitle || "Ricardo's Portifolio"}</title>
    </Head>
    <Wrapper role="root">
      <BlackBox data-testid="parent">
        <header>
          {defaultTitle && (
            <h1>
              <Link href="/">
                {title ? `⌈ ${title} ⌋` : `⌈ Wired Site For Weird People ⌋`}
              </Link>
            </h1>
          )}
          <Menu />
        </header>
        <main data-testid="children">{children}</main>
        <footer>
          
        </footer>
      </BlackBox>
    </Wrapper>
  </ThemeProvider>
);

export default BaseLayout;
