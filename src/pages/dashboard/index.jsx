import React from "react";
import { Route, Routes } from "react-router-dom";
const View = React.lazy(() => import("./view"));

const Dashboard = (props) => {
  return (
    <Routes>
       <Route path={`/dashboard`} element={<View />} />
       <Route path={`/`} element={ <View />} />
    </Routes>
  )
};

export default Dashboard;
