import { createContext, useState, type ReactNode } from "react";
import {
  type IEmployeeData,
  type UserDataContext,
} from "./components/EmployeesForm/types";

export const EmployeeContext = createContext<UserDataContext | undefined>(
  undefined,
);
export const BlogManager = ({ children }: { children: ReactNode }) => {
  const [userData, setUserData] = useState<IEmployeeData | undefined>(
    undefined,
  );
  return (
    <EmployeeContext.Provider value={{ userData, setUserData }}>
      {children}
    </EmployeeContext.Provider>
  );
};
