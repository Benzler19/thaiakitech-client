import React from "react";
import { Route, Routes } from "react-router-dom";

const View = React.lazy(() => import("./view"));

const Achievements = (props) => {
  return (
    <Routes>
      <Route path={`/achievements/view`} element={<View />} />
      <Route path={`*`} element={<View />} />
    </Routes>
  );
};

export default Achievements;
