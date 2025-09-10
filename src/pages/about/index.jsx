import React from "react";
import { Route, Routes } from "react-router-dom";

const View = React.lazy(() => import("./view"));

const About = (props) => {
  return (
    <Routes>
      <Route path={`/about/*`} element={<View />} />
      <Route path={`/`} element={<View />} />
    </Routes>
  );
};

export default About;
