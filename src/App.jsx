import React, { Suspense, useState } from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
// import Auth from "./component/auth/Auth";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "primereact/resources/primereact.css";
import Auth from "./component/auth/Auth";
const user_name = localStorage.getItem("username");

const loading = (
  <div className="pt-3 text-center">
    <div className="sk-spinner sk-spinner-pulse"></div>
  </div>
);

const Layout = React.lazy(() => import("./component/layout/layout"));
// const Login = React.lazy(() => import("./pages/login"));
const Dashboard = React.lazy(() => import("./pages/dashboard/view"));

const App = (props) => {

  return (
    <Auth>
      <HashRouter>
        <Suspense fallback={loading}>
          <Routes>
            {/* {user_name != "" && user_name != null ? null : <Route path="/login" name="login" element={<Login />} />} */}
            {/* <Route path={user_name != "" && user_name != null ? "/" : "/login"} name="login" element={user_name != "" && user_name != null ? <Layout /> : <Login />} /> */}

            <Route path="*" name="หน้าแรก" index element={<Layout />} />
          </Routes>
        </Suspense>
      </HashRouter>
    </Auth>
  );
};

export default App;
