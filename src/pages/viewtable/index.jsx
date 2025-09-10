
import React from "react";
import { Route, Routes } from "react-router-dom";
import Viewtable from "../viewtable/view";

const View = React.lazy(() => import("./view"));

const Profile = (props) => {
  const { authenticated } = props;
  console.log('authenticated', authenticated)
  return (
    <Routes>
      { authenticated && < Route path={`/viewtable`} element={<View />} />}
      { authenticated &&<Route path={`/`} element={<View />} /> }
    </Routes>
  );
};

export default Viewtable;