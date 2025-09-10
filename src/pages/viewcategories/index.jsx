import React from "react";
import { Route, Routes } from "react-router-dom";

const View = React.lazy(() => import("./view"));
const Viewcategories = (props) => {
  return (
    <Routes>
      <Route path={`/viewcategories/*`} element={<View />} />
      <Route path={`*`} element={<View />} />
    </Routes>
  );
};

export default Viewcategories;
