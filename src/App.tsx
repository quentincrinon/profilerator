import { useEffect } from "react";
import ProfileItem from "./ProfileItem";
import { Button } from "./components/Buttons";
import { Header } from "./components/Header";
import { ProfileLocation, ProfileName } from "./types";
import styled from "styled-components";
import { Dropdown } from "./components/Dropdown";
import { useCookie } from "./hooks/useCookie";
import { profileCatalog } from "./data/profiles";

const DropdownContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin-bottom: ${({ theme }) => theme.spacing}px;
`;

const Content = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${({ theme }) => theme.spacing}px;
  margin-top: ${({ theme }) => theme.spacing * 1.5}px;
`;

const Controls = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: ${({ theme }) => theme.spacing * 1}px;
`;

const nationalities = [
  { key: "us", name: "United States" },
  { key: "gb", name: "United Kingdom" },
  { key: "au", name: "Australia" },
  { key: "sg", name: "Singapore" },
  { key: "hk", name: "Hong Kong" },
  { key: "adgm", name: "ADGM" },
];

const App = () => {
  const [profile, setProfile] = useCookie("profilerator_profile", null);
  const [selectedNationality, setSelectedNationality] = useCookie(
    "profilerator_selectedNationality",
    "us"
  );

  useEffect(() => {
    if (!profile) {
      generateProfile();
    }
  }, []);

  const getRandomProfile = () => {
    // Get profiles from the selected nationality
    const profiles = profileCatalog[selectedNationality];
    if (!profiles || profiles.length === 0) {
      return null;
    }
    const randomIndex = Math.floor(Math.random() * profiles.length);
    return profiles[randomIndex];
  };

  const generateProfile = () => {
    const profile = getRandomProfile();
    setProfile(profile);
  };

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
  };

  const getNameString = (name: ProfileName) => {
    return `${name.first} ${name.last}`;
  };

  const getEmail = (name: ProfileName) => {
    return `${name.first.toLowerCase()}.${name.last.toLowerCase()}@test.com`;
  };

  const getCountry = (location: ProfileLocation) => {
    return location.country;
  };

  const removeTaxIdFormatting = (taxId: string) => {
    // Remove formatting characters from various tax ID formats:
    // US SSN: 123-45-6789
    // GB NINO: AB 12 34 56 C
    // AU TFN: 123 456 782
    // SG NRIC: S1234567D (no formatting)
    // HK HKID: A123456(7)
    // ADGM Emirates ID: 784-1234-5678901-2
    return taxId.replace(/[- ()]/g, "");
  };

  const handleNationalitySelectionChange = (key: string) => {
    setSelectedNationality(key);
  };

  if (!profile) {
    return null;
  }

  const taxId = profile.id.value;

  return (
    <>
      <Header>Random Name Generator</Header>
      <DropdownContainer>
        <Dropdown
          options={nationalities}
          handleChange={handleNationalitySelectionChange}
          selected={selectedNationality}
        />
      </DropdownContainer>
      <Content>
        <ProfileItem
          label="Full Name"
          value={getNameString(profile.name)}
          onCopy={() => copyToClipboard(getNameString(profile.name))}
        />
        <ProfileItem
          label="Email"
          value={getEmail(profile.name)}
          onCopy={() => copyToClipboard(getEmail(profile.name))}
        />
        <ProfileItem
          label="Address"
          value={`${profile.location.street.number} ${profile.location.street.name}`}
          onCopy={() =>
            copyToClipboard(`${profile.location.street.number} ${profile.location.street.name}`)
          }
        />
        <ProfileItem
          label="City"
          value={profile.location.city}
          onCopy={() => copyToClipboard(profile.location.city)}
        />
        <ProfileItem
          label="State"
          value={profile.location.state}
          onCopy={() => copyToClipboard(profile.location.state)}
        />
        <ProfileItem
          label="Postcode"
          value={profile.location.postcode.toString()}
          onCopy={() => copyToClipboard(profile.location.postcode.toString())}
        />
        <ProfileItem
          label="Country"
          value={getCountry(profile.location)}
          onCopy={() => copyToClipboard(getCountry(profile.location))}
        />
        <ProfileItem
          label="Phone"
          value={profile.phone}
          onCopy={() => copyToClipboard(profile.phone)}
        />
        {taxId && (
          <ProfileItem
            label="Tax ID"
            prefix={profile.id.name}
            value={profile.id.value}
            onCopy={() => copyToClipboard(removeTaxIdFormatting(profile.id.value))}
          />
        )}
        <Controls>
          <Button onClick={generateProfile}>New name</Button>
        </Controls>
      </Content>
    </>
  );
};

export default App;
