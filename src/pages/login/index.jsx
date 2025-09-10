import React from "react";
import { Route, Routes } from "react-router-dom";
const View = React.lazy(() => import("./view"));

const Login = (props) => {
  return (
    <Routes>
       <Route path={`/`} element={ <View />} />
    </Routes>
  )
};

export default Login;
