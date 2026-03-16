import { PageWrapper, ClientLink, Title, Subtitle } from ".//styles";

function Clients() {
  return (
    <PageWrapper>
      <Title>Client Directory</Title>
      <Subtitle>Manage and view information about our global partners</Subtitle>
      <ClientLink to="/clients/apple">Apple Inc.</ClientLink>
      <ClientLink to="/clients/facebook">Meta Platforms</ClientLink>
      <ClientLink to="/clients/google">Google LLC</ClientLink>
    </PageWrapper>
  );
}

export default Clients;
