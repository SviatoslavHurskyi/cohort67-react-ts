import { PageWrapper, ButtonControl, ContentText, Title } from "./styles";

import { useNavigate } from "react-router-dom";

import Button from "components/Button/Button";

function Apple() {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  return (
    <PageWrapper>
      <Title>Apple Inc.</Title>
      <ContentText>
        Information about company: Apple Inc. is an American multinational
        technology company. It is one of the world's most valuable companies and
        the largest technology company by revenue. 
        <div>Founded: 1976 </div>
        <div>Products: iPhone, Mac, iPad, Apple Watch.</div> 
        <div>CEO: Tim Cook.</div>
      </ContentText>
      <ButtonControl>
        <Button onClick={goBack} name="Go back" />
      </ButtonControl>
    </PageWrapper>
  );
}

export default Apple;
