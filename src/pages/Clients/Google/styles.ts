import styled from "@emotion/styled";

export const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 40px;
  gap: 20px;     
  background-color: #f9f9fb; 
`;

export const Title = styled.p`
  font-size: 32px;
  color: #000a42;
  margin: 0;
`;

export const ContentText = styled.div`
  font-size: 18px;
  line-height: 1.6;
  color: #4a4a4a;
  max-width: 700px; 

& div {
    margin-top: 4px;
  }
`;

export const ButtonControl = styled.div`
  width: 300px;
  margin-top: 20px;
`;