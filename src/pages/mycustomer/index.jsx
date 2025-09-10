import React from "react";
import { Route, Routes } from "react-router-dom";

const View = React.lazy(() => import("./view"));

const Mycustomer = (props) => {
  return (
    <Routes>
      <Route path={`/mycustomer/view`} element={<View />} />
      <Route path={`*`} element={<View />} />
    </Routes>
  );
};

export default Mycustomer; 
