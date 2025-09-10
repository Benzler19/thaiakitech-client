import React from "react";
import { Route, Routes } from "react-router-dom";
import UpdateTable from "../updatetable/view";

const View = React.lazy(() => import("./view"));

const Profile = (props) => {
  const { authenticated } = props;
  console.log("authenticated", authenticated);
  return (
    <Routes>
      <Route path={`/updatetable/:code`} element={<View />} />
      <Route path={`/`} element={<View />} />
    </Routes>
  );
};

export default UpdateTable;