import React from "react";
import { Route, Routes } from "react-router-dom";

const Insert = React.lazy(() => import("./insert"));
const View = React.lazy(() => import("./view"));
const Update = React.lazy(() => import("./update"));
const Select = React.lazy(() => import("./selectcontact"));

const Contact = (props) => {
  const { authenticated } = props;
  return (
    <Routes>
      <Route path="/contact/view" element={<View />} />
      <Route path="/contact/" element={<Insert />} />
      <Route path="/contact/update/:code" element={<Update />} />
      <Route path="/selectcontact" element={<Select/>}/>
      <Route path="/" element={<Insert />} />
    </Routes>
  );
};

export default Contact;
