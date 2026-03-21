import { PageWrapper, Title, ContentText, ButtonControl} from "./styles";

import { useNavigate } from "react-router-dom";

import Button from "components/Button/Button";

function Google() {
    const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  return (
    <PageWrapper>
        <Title>Google LLC</Title>
       <ContentText> 
      Information about company: Google is a technology company that specializes
      in Internet-related services and products, which include online
      advertising technologies, a search engine, cloud computing, and software.
      <div>Founded: 1998 </div>
      <div>Products: Search, Android, YouTube, Gmail.</div>
      <div>Motto: "Do the right thing".</div>
      </ContentText>
      <ButtonControl>
        <Button onClick={goBack} name="Go back" />
      </ButtonControl>
    </PageWrapper>
  );
}

export default Google;
