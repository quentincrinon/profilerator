import { createGlobalStyle } from "styled-components";

export const theme = {
  colors: {
    background: "#ffffff",
    text: "#000000",
    border: "#000000",
    buttonBackground: "#000000",
    buttonText: "#ffffff",
    buttonBackgroundHover: "#ffffff",
    buttonTextHover: "#000000",
  },
  fontSize: 10,
  spacing: 8,
  borderWidth: 1,
  borderRadius: 0,
  lineHeight: 1.2,
  headingLineHeight: 0.9,
  headingLetterSpacing: "-0.025em",
};

export const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;600&family=Arimo:wght@400;700&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Arimo', sans-serif;
    font-size: ${({ theme }) => theme.fontSize}px;
    font-weight: 400;
    line-height: ${({ theme }) => theme.lineHeight};
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-width: 320px;
    padding: ${({ theme }) => theme.spacing * 2}px;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'Work Sans', sans-serif;
    font-weight: 400;
    line-height: ${({ theme }) => theme.headingLineHeight};
    letter-spacing: ${({ theme }) => theme.headingLetterSpacing};
  }

  #root {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
`;
