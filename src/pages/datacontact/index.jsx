import React from "react";
import { Route, Routes } from "react-router-dom";

const View = React.lazy(() => import("./view"));

const Datacontact = (props) => {
  return (
    <Routes>
      <Route path={`/datacontact/view`} element={<View />} />
      <Route path={`*`} element={<View />} />
    </Routes>
  );
};

export default Datacontact;
