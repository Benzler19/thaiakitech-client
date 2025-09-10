import React from "react";
import { Container, Grid, Divider, Card } from "@mui/material";
import AOS from "aos";
import "aos/dist/aos.css";
import styled from "styled-components";
import ThaiAkitechPro from "../../assets/ThaiAkitechPro.png";
import { StyledCard } from "./Style";
import Abj from "../../assets/Abj.jpg";
import pn1 from "../../assets/Carousel/work/custom/cus1.png";
import pn2 from "../../assets/Carousel/work/custom/cus2.png";
import pn3 from "../../assets/Carousel/work/custom/cus3.png";
import pn4 from "../../assets/Carousel/work/custom/cus4.png";
import pn5 from "../../assets/Carousel/work/custom/cus5.png";
import pn6 from "../../assets/Carousel/work/custom/cus6.png";
import BackG from "../../assets/Bg1432.jpg";
import "./components/mycustomer.css";

AOS.init({
  duration: 1000,
});

const CustomCard = styled(Card)`
  background-image: white;
  background-size: auto;
  padding: 5rem 5rem;
  background-position: center;
  animation: slideBackground 7s linear infinite alternate;

  @keyframes slideBackground {
    from {
      background-position: center;
    }
    to {
      background-position: right 50%;
    }
  }
`;
const StyledContainer = styled(Container)`
  padding: 2rem 5rem 40px;
  background-color: white;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-image: linear-gradient(180deg, #fff, #cee5fd);
`;

const Mycustomer = () => {
  return (
    <CustomCard style={{ maxWidth: "max-content" }}>
      <div data-aos="fade-up">
          <div
            className="animation-typingd"
            style={{
              fontSize: "24px",
              fontWeight: "700",
              fontStyle: "normal",
            }}
          >
            ลูกค้าที่ไว้ใจและเลือกใช้บริการของเรา <br />
          </div>
          <Divider
            style={{
              position: "relative",
              backgroundColor: "#0693e3",
              height: "4px",
              margin: "20px 0",
              width: "10rem",
            }}
          />
      </div>

      <Grid container spacing={3} style={{ justifyContent: "center" }}>
        {[Abj, pn1, pn2, pn3, pn4, pn5, pn6].map((imageSrc, index) => (
        <Grid
        item
        xs={12}
        sm={6}
        md={4}
        lg={2.4}
        key={index}
        style={{ textAlign: "center" }}
      >
        <div data-aos="fade-up">
          <StyledCard className="h-auto shadow-4 hover:shadow-5">
            <img src={imageSrc} className="pl-5"/>
          </StyledCard>
        </div>
      </Grid>
        ))}
      </Grid>
    </CustomCard>
  );
};

export default Mycustomer;
