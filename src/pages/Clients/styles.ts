import styled from "@emotion/styled";
import { Link } from "react-router-dom";

export const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding-left: 40px;
`;

export const Title = styled.p`
  font-size: 32px;
  color: #000830;
  margin: 0;
`;

export const Subtitle = styled.p`
  font-size: 16px;
  color: #64748b; 
  margin-bottom: 30px;
  margin-top: 6px;
`;

export const ClientLink = styled(Link)`
  font-size: 22px;
  font-weight: normal;
  text-decoration: none;
  color: #000a42;
  margin-top: 20px;
  
  &:hover {
    text-decoration: underline;
    color: #0056b3;
  }
`;
