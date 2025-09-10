import React from "react";
import { Route, Routes } from "react-router-dom";

const View = React.lazy(() => import("./view"));
const Change = React.lazy(() => import("./admin"));

const Profile = (props) => {
  return (
    <Routes>
      <Route path={`/profile/view`} element={<View />} />
      <Route path="/admin/" element={<Change />} />
      <Route path={`*`} element={<View />} />
    </Routes>
  );
};

export default Profile;
