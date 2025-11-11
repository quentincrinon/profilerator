import styled from "styled-components";

type ButtonProps = {
  onClick: () => void;
  children: React.ReactNode;
};

const ButtonCommon = styled.button`
  font-family: 'Arimo', sans-serif;
  font-size: 1em;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.05em;

  margin: ${({ theme }) => theme.spacing / 2}px 0;
  padding: ${({ theme }) => theme.spacing}px ${({ theme }) => theme.spacing * 2}px;

  border-radius: ${({ theme }) => theme.borderRadius}px;
  border: ${({ theme }) => theme.borderWidth}px solid ${({ theme }) => theme.colors.border};

  color: ${({ theme }) => theme.colors.buttonText};
  background-color: ${({ theme }) => theme.colors.buttonBackground};

  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.buttonTextHover};
    background-color: ${({ theme }) => theme.colors.buttonBackgroundHover};
    border-color: ${({ theme }) => theme.colors.border};
  }

  &:active {
    transform: translateY(1px);
  }
`;

const StyledButton = styled(ButtonCommon)`
  min-width: 96px;
`;

export const Button = ({ onClick, children }: ButtonProps) => (
  <StyledButton onClick={onClick}>{children}</StyledButton>
);

const StyledIconButton = styled(ButtonCommon)`
  padding: ${({ theme }) => theme.spacing / 2}px ${({ theme }) => theme.spacing}px;
  min-width: auto;
`;

export const IconButton = ({ onClick, children }: ButtonProps) => (
  <StyledIconButton onClick={onClick}>{children}</StyledIconButton>
);
