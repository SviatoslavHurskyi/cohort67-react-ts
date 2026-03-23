// Импортируем BrowserRouter, Route, Routes для настройки маршрутизации
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

// import Layout from "components/Layout/Layout";
import Home from "pages/EmployeeApp/Home/Home";
import About from "pages/EmployeeApp/About/About";
import LogIn from "pages/EmployeeApp/LogIn/LogIn";
import ContactUs from "pages/EmployeeApp/ContactUs/ContactUs";
import GlobalStyles from "styles/GlobalStyles";

import Clients from "pages/Clients/Clients";
import Apple from "pages/Clients/Apple/Apple";
import Facebook from "pages/Clients/Facebook/Facebook";
import Google from "pages/Clients/Google/Google";

import { ROUTES } from "lessons/HiTech/components/routesthighttech";
import CreateEmployee from "lessons/HiTech/components/CreateEmployee/CreateEmployee";
import Employees from "lessons/HiTech/components/Employees/Employees";
import Layout from "lessons/HiTech/components/Layout/Layout";
import { BlogManager } from "lessons/HiTech/EmployeeContext";

// Homeworks
import Homework_06 from "./homeworks/Homework_06/Homework_06";
import Homewwork_07 from "homeworks/Homework_07/Homework_07";
import Homework_08 from "homeworks/Homework_08/Homework_08";
import Homework_09 from "homeworks/Homework_09/Homework_09";
import Homework_10 from "homeworks/Homework_10/Homework_10";
import Homework_12 from "homeworks/Homework_12/Homework_12";

// Lessons
import Lesson_07 from "./lessons/Lesson_07/Lesson_07";
import Lesson_06 from "./lessons/Lesson_06/Lesson_06";
import Lesson_08 from "lessons/Lesson_08/Lesson_08";
import Lesson_09 from "lessons/Lesson_09/Lesson_09";
import Lesson_11 from "lessons/Lesson_11/Lesson_11";
import Lesson_12 from "lessons/Lesson_12/Lesson_12";

// import Lesson_10 from "lessons/Lesson_10/Lesson_10";

function App() {
  return (
    <BrowserRouter>
      <GlobalStyles />

      <Layout>
        <BlogManager>
          <Routes>
            {/* <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<LogIn />} />
          <Route path="/contactUs" element={<ContactUs />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="*" element="Page Not Found" />
          <Route path="/clients/apple" element={<Apple />} />
          <Route path="/clients/facebook" element={<Facebook />} />
          <Route path="/clients/google" element={<Google />} /> */}
            <Route
              path="/"
              element={<Navigate to={ROUTES.CREATE_EMPLOYEE} />}
            />
            <Route path={ROUTES.CREATE_EMPLOYEE} element={<CreateEmployee />} />
            <Route path={ROUTES.EMPLOYEES} element={<Employees />} />
            <Route path={ROUTES.NOT_FOUND} element="Page Not Found" />
          </Routes>
        </BlogManager>
      </Layout>

      {/* Homeworks */}
      {/* <Homework_06 /> */}
      {/* <Homewwork_07 /> */}
      {/* <Homework_09 /> */}
      {/* <Homework_10 /> */}
      {/* <Homework_12/> */}
      {/* Lessons */}
      {/* <Lesson_06 /> */}
      {/* <Lesson_07 /> */}
      {/* <Lesson_08 /> */}
      {/* <Lesson_09 /> */}
      {/* <Lesson_10 /> */}
      {/* <Lesson_11/> */}
      {/* <Lesson_12/> */}
    </BrowserRouter>
  );
}

export default App;
