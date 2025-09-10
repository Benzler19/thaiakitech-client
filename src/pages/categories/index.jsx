import React from "react";
import { Route, Routes } from "react-router-dom";

const View = React.lazy(() => import("./view"));
const Detail = React.lazy(() => import("./detail"));
const Allcategories = React.lazy(() => import("./allcate"));

const Categories = (props) => {
  const { authenticated } = props;
  return (
    <Routes>
      <Route path={`/categories/*`} element={<View />} />
      <Route path={`/categories/detail/:uuid`} element={<Detail />} />
      <Route path={`/categories/view/*`} element={<Allcategories />} />
      <Route path={`/`} element={<View />} />

      {/* <Route path="/" element={<View />} />
      <Route path="detail/:uuid" element={<Detail />} />
      <Route path="view" element={<Allcategories />} /> */}
    </Routes>
  );
};

export default Categories;
