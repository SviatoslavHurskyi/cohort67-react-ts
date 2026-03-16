import { PageWrapper, Title, ContentText, ButtonControl } from "./styles";

import { useNavigate } from "react-router-dom";

import Button from "components/Button/Button";

function Facebook() {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  return (
    <PageWrapper>
      <Title>Meta (Facebook)</Title>
      <ContentText>
        Information about company: Meta Platforms, Inc. is a social media and
        technology company. It is the parent organization of Facebook,
        Instagram, and WhatsApp.
        <div>Founded: 2004</div>
        <div>Focus: Social networking, Metaverse, Virtual Reality.</div>
        <div>Headquarters: Menlo Park, California.</div>
      </ContentText>
      <ButtonControl>
        <Button onClick={goBack} name="Go back" />
      </ButtonControl>
    </PageWrapper>
  );
}

export default Facebook;
