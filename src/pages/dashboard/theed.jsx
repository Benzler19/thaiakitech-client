import React from "react";
import { Container, Grid, Divider, Card } from "@mui/material";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";
import Wip1 from "../../assets/WIp1.jpg";
import Wip2 from "../../assets/Wip2.jpg";
import Wip3 from "../../assets/Wip3.jpg";
import Wip4 from "../../assets/Wip4.jpg";
import Wip5 from "../../assets/Wip5.jpg";
import Wip6 from "../../assets/Wip6.jpg";
import { StyledCard, CustomCard, CardContainer, RotatedCard,Cardstyle } from "./Style";

AOS.init({ duration: 1000 });

const Theed = () => {
  const links = [
    { url: "/about", image: Wip1 },
    { url: "/mycustomer", image: Wip2 },
    { url: "/partner", image: Wip3 },
    { url: "/datacontact", image: Wip4 },
    { url: "/contact", image: Wip5 },
    { url: "/profile", image: Wip6 },
  ];

  return (
    <CustomCard style={{ maxWidth: "max-content" }}>
<div data-aos="fade-up">
        <div
          style={{
            fontSize: "24px",
            fontWeight: "700",
            fontStyle: "normal",
          }}
        >
          ThaiakitechPage <br />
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
      </div>
      <Grid container spacing={3} style={{ justifyContent: "center" }}>
        {links.map(({ url, image }, index) => (
          <Grid
            item
            xs={12}
            sm={12}
            md={6}
            lg={3}
            key={index}
            style={{ textAlign: "center" }}
          >
            <div data-aos="fade-up">
                <div data-aos="fade-up">
                  <Link to={url}>
                    <RotatedCard >
                      <img src={image} alt={`Wip${index + 1}`} />
                    </RotatedCard>
                  </Link>
                </div>
            </div>
          </Grid>
        ))}
      </Grid>
    </CustomCard>
  );
};

export default Theed;
