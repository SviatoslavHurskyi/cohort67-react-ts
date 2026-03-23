import { type Dispatch, type SetStateAction } from "react";

export enum CONTACT_EMPLOYEES_FORM {
  NAME = "name",
  SURNAME = "surname",
  AGE = "age",
  JOB_POSITION = "jobposition",
}

export interface IEmployeeData {
  name: string;
  surname: string;
  age: string;
  jobposition: string;
}

export interface UserDataContext {
  userData: IEmployeeData | undefined; // userData будет либо объект который сверху - либо undefined
  setUserData: Dispatch<SetStateAction<IEmployeeData | undefined>>;
}
