import styled from "styled-components";

export const MarkdownContainer = styled.div`
  font-family: "Fira Code", monospace;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.8;
  padding: ${({ theme }) => theme.space[4]};
  text-align: left;

  /* HEADERS */
  h1 {
    font-size: ${({ theme }) => theme.fontSizes[4]};
    color: ${({ theme }) => theme.colors.coral};
    margin: ${({ theme }) => theme.space[2]} 0 ${({ theme }) => theme.space[3]}
      0;
  }

  h2 {
    font-size: ${({ theme }) => theme.fontSizes[2]};
    color: ${({ theme }) => theme.colors.blue};
    margin: ${({ theme }) => theme.space[3]} 0 ${({ theme }) => theme.space[2]}
      0;
  }

  h3 {
    font-size: ${({ theme }) => theme.fontSizes[4]};
    color: ${({ theme }) => theme.colors.gold};
    margin: ${({ theme }) => theme.space[2]} 0 ${({ theme }) => theme.space[2]}
      0;
  }

  /* LISTAS */
  ul {
    list-style: none;
    padding-left: ${({ theme }) => theme.space[4]};
  }

  li {
    margin-bottom: ${({ theme }) => theme.space[2]};
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.space[2]};
    position: relative;
    padding-left: ${({ theme }) => theme.space[4]};
    &::before {
      content: "•";
      position: absolute;
      left: 0;
      color: ${({ theme }) => theme.colors.coral};
      font-size: 1.2em;
      line-height: 1;
    }
  }

  input[type="checkbox"] {
    accent-color: ${({ theme }) => theme.colors.coral};
    transform: scale(1.2);
  }

  /* CÓDIGO */
  code {
    background: rgba(255, 0, 255, 0.08);
    color: ${({ theme }) => theme.colors.purple};
    padding: 3px 6px;
    border-radius: 5px;
    font-family: "Fira Code", monospace;
    font-size: 0.95em;
  }

  /* TABELAS */
  table {
    border-collapse: collapse;
    width: 100%;
    margin-bottom: ${({ theme }) => theme.space[4]};
  }

  th,
  td {
    border: 1px solid ${({ theme }) => theme.colors.blue};
    padding: ${({ theme }) => theme.space[2]};
    text-align: left;
  }

  th {
    background: ${({ theme }) => theme.secondaryColors.coral10};
    color: ${({ theme }) => theme.colors.black};
  }

  /* SEPARADOR */
  hr {
    border: none;
    border-top: 2px dashed ${({ theme }) => theme.colors.purple};
    margin: ${({ theme }) => theme.space[4]} 0;
  }

  /* BLOCKQUOTE */
  blockquote {
    border-left: 4px solid ${({ theme }) => theme.colors.green};
    padding-left: ${({ theme }) => theme.space[3]};
    color: ${({ theme }) => theme.colors.grey30};
    font-style: italic;
    margin: ${({ theme }) => theme.space[3]} 0;
  }

  /* LINKS */
  a {
    color: ${({ theme }) => theme.colors.primary};
    text-decoration: underline;
    transition: color 0.2s;
  }

  a:hover {
    color: ${({ theme }) => theme.colors.coral};
  }
`;
