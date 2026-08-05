import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  :root {
    --black:          #000000;
    --surface:         #0c0c0c;
    --surface-raised:  #131313;
    --hairline:        rgba(255, 255, 255, 0.08);

    --accent:          #96896d;
    --accent-soft:     rgba(150, 137, 109, 0.14);
    --accent-hairline: rgba(150, 137, 109, 0.35);

    --text-primary:    #FFFFFF;
    --text-secondary:  #dddddd;
    --text-tertiary:   #8a8a8a;

    --font-display: 'Oswald', sans-serif;
    --font-body:    'Manrope', sans-serif;

    --content-width: 640px;
    --header-height: 68px;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }

  html {
    -webkit-text-size-adjust: 100%;
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    background-color: var(--black);
    color: var(--text-secondary);
    font-family: var(--font-body);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }

  h1, h2, h3, p {
    margin: 0;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    font-family: inherit;
    background: none;
    border: none;
    cursor: pointer;
  }

  img {
    max-width: 100%;
    display: block;
  }

  section {
    scroll-margin-top: calc(var(--header-height) + 16px);
  }

  ::selection {
    background: var(--accent);
    color: var(--black);
  }

  :focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`;

export default GlobalStyle;
