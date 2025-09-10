import React from "react";
import { Divider } from "primereact/divider";
import "primeicons/primeicons.css";
import Main from "../about/main";
import Footer from "../../component/layout/footer";
import Vid from "./components/video";

const View = () => {
  return (
    <div className="bg-white">
      <Vid />
      <Divider />
      <Main />
      <Divider />
      <Footer />
      </div>
  );
};

export default View;
