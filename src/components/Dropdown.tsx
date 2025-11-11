import styled from "styled-components";

type Option = {
  key: string;
  name: string;
};

type DropdownProps = {
  options: Option[];
  selected: string;
  handleChange: (key: string) => void;
};

const StyledSelect = styled.select`
  font-family: 'Arimo', sans-serif;
  font-size: 0.875em;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.05em;

  width: auto;
  min-width: 160px;
  margin: 0;
  padding: ${({ theme }) => theme.spacing}px ${({ theme }) => theme.spacing * 2}px;
  min-height: 28px;

  border-radius: ${({ theme }) => theme.borderRadius}px;
  border: ${({ theme }) => theme.borderWidth}px solid ${({ theme }) => theme.colors.border};

  color: ${({ theme }) => theme.colors.buttonText};
  background-color: ${({ theme }) => theme.colors.buttonBackground};

  cursor: pointer;
  transition: all 0.2s ease;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right ${({ theme }) => theme.spacing}px center;
  background-size: 1em;
  padding-right: ${({ theme }) => theme.spacing * 3}px;

  &:hover {
    color: ${({ theme }) => theme.colors.buttonTextHover};
    background-color: ${({ theme }) => theme.colors.buttonBackgroundHover};
    border-color: ${({ theme }) => theme.colors.border};
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.border};
  }

  option {
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const Dropdown = ({ options, selected, handleChange }: DropdownProps) => {
  return (
    <StyledSelect
      value={selected}
      onChange={(e) => handleChange(e.target.value)}
    >
      {options.map((option) => (
        <option key={option.key} value={option.key}>
          {option.name}
        </option>
      ))}
    </StyledSelect>
  );
};
