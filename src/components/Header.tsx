import styled from "styled-components";

export const Header = styled.h1`
  font-family: 'Work Sans', sans-serif;
  font-size: 1rem;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: ${({ theme }) => theme.headingLetterSpacing};
  line-height: ${({ theme }) => theme.headingLineHeight};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing * 1.5}px;
`;
