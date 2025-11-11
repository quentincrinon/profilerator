import { useState } from "react";
import styled from "styled-components";

type ProfileItemProps = {
  label: string;
  value: string;
  onCopy: () => void;
  prefix?: string;
};

const Item = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing / 2}px;
`;

const Label = styled.div`
  font-size: 0.5rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({ theme }) => theme.colors.text};
  padding-left: ${({ theme }) => theme.spacing / 2}px;
`;

const Prefix = styled.div`
  position: absolute;
  left: 0;
  height: 100%;
  top: 0;
  padding: 0 ${({ theme }) => theme.spacing}px;
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  border-right: ${({ theme }) => theme.borderWidth}px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius}px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7em;
  font-weight: 700;
  letter-spacing: 0.05em;
`;

const Content = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ItemContent = styled.div`
  position: relative;
  font-family: "Arimo", sans-serif;
  font-size: 0.875em;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: ${({ theme }) => theme.spacing}px ${({ theme }) => theme.spacing * 2}px;
  background-color: ${({ theme }) => theme.colors.background};
  border: ${({ theme }) => theme.borderWidth}px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius}px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  min-height: 28px;
  cursor: pointer;
  user-select: none;

  &:hover {
    background-color: #e6e6e6ff;
  }

  &:active {
    opacity: 0.5;
  }
`;

const ProfileItem = ({ label, value, onCopy, prefix }: ProfileItemProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopy();
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  return (
    <Item>
      <Label>{label}</Label>
      <ItemContent onClick={handleCopy} aria-label={`Copy ${label} to Clipboard`}>
        {prefix && !copied ? <Prefix>{prefix}</Prefix> : null}
        <Content>{copied ? "Copied to clipboard" : value}</Content>
      </ItemContent>
    </Item>
  );
};

export default ProfileItem;
