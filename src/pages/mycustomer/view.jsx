import React, { useState, useEffect, useRef } from "react";
import { Divider } from "primereact/divider";
import "primeicons/primeicons.css";
import Mycustomer from "./mycustomer";
import Footer from "../../component/layout/footer";
import { Box, Container, Stack, Typography } from "@mui/material";
import AOS from "aos";
import "aos/dist/aos.css";
import "./components/mycustomer.css";

AOS.init({
  duration: 1000, // ตัวอย่างการกำหนดค่าความเร็วในการเล่น animation เป็น 1 วินาที (1000 milliseconds)
});

const View = () => {
  return (
    <div>
      <Mycustomer />
      <Divider />
      <Footer />
    </div>
  );
};

export default View;
