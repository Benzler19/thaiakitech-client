import React from "react";
import { Route, Routes } from "react-router-dom";

const View = React.lazy(() => import("./view"));

const Partner = (props) => {
  return (
    <Routes>
      <Route path={`/partner/view`} element={<View />} />
      <Route path={`*`} element={<View />} />
    </Routes>
  );
};

export default Partner;
