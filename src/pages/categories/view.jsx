import React from "react";
import { Container, Grid, Divider, Card } from "@mui/material";
import AOS from "aos";
import "aos/dist/aos.css";
import styled from "styled-components";
import ThaiAkitechPro from "../../assets/ThaiAkitechPro.png";
import { StyledCard } from "../mycustomer/Style";
import Abj from "../../assets/Abj.jpg";
import pn1 from "../../assets/Carousel/work/custom/cus1.png";
import pn2 from "../../assets/Carousel/work/custom/cus2.png";
import pn3 from "../../assets/Carousel/work/custom/cus3.png";
import pn4 from "../../assets/Carousel/work/custom/cus4.png";
import pn5 from "../../assets/Carousel/work/custom/cus5.png";
import pn6 from "../../assets/Carousel/work/custom/cus6.png";
import BackG from "../../assets/Bg1432.jpg";
import "../mycustomer/components/mycustomer.css";
import Footer from "../../component/layout/footer";
import Allcategories from "./allcate";
import Header from "./component/header"
import "./component/pagecate.css"
import Detail from "./detail"


const Categories = () => {
  return <div>
    {/* <Header/> */}
    <Allcategories/>
    <Footer/>

  </div>;
};

export default Categories;
