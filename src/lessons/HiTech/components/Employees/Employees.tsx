import { useContext } from "react";
import { EmployeeContext } from "../../EmployeeContext";
import { OutputCard, CardInfo, UserInfo, InfoContainer } from "./styles";

function Employees() {
  // 2. Подключаемся к нашему хранилищу
  const employeeContext = useContext(EmployeeContext);

  const userData = employeeContext?.userData;
  return (
    <OutputCard>
      <InfoContainer>
        <CardInfo>Name</CardInfo>
        <UserInfo>{userData?.name || "-"}</UserInfo>
      </InfoContainer>
      <InfoContainer>
        <CardInfo>Surname</CardInfo>
        <UserInfo>{userData?.surname || "-"}</UserInfo>
      </InfoContainer>
      <InfoContainer>
        <CardInfo>Age</CardInfo>
        <UserInfo>{userData?.age || "-"}</UserInfo>
      </InfoContainer>
      <InfoContainer>
        <CardInfo>Job position</CardInfo>
        <UserInfo>{userData?.jobposition || "-"}</UserInfo>
      </InfoContainer>
    </OutputCard>
  );
}
export default Employees;
