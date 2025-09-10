import React, { useState, useEffect, useRef } from "react";
import { Container } from "@mui/material";
import { Divider } from "@mui/material";
import "primeicons/primeicons.css";
import { StyledCard, StyledContainer } from "./css/Style"
import { Grid } from "@mui/material";
import { Avatar } from "primereact/avatar";
import { Button } from "primereact/button";
import ThaiAkitechPro from "../../assets/ThaiAkitechPro.png";
import AOS from "aos";
import "aos/dist/aos.css";
import { Card } from "@mui/material";
import BackG from "../../assets/Bg1432.jpg";
import styled from "styled-components";
import Line from "../../assets/Line.jpg";
import Swal from "sweetalert2";

AOS.init({
  duration: 1000,
});

const CustomCard = styled(Card)`
  background-image: url(${BackG});
  background-size: auto;
  background-position: left;
  animation: slideBackground 7s linear infinite alternate;

  @keyframes slideBackground {
    from {
      background-position: left;
    }
    to {
      background-position: right 50%;
    }
  }
`;

const Achievements = () => {
  const [phoneNumber, setPhoneNumber] = useState("0994897898 , 044210299");

  const copyPhoneNumber = () => {
    navigator.clipboard.writeText(phoneNumber);
    Swal.fire({
      icon: "success",
      title: "คัดลอก!",
      text: "คัดลอกหมายเลขเทอร์โทรศัพท์ไปยัง clipboard แล้ว",
      showConfirmButton: false,
      timer: 2000,
    });
  };

  return (
    <CustomCard
      style={{
        padding: "3rem 20px",
        maxWidth: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Grid container spacing={2} style={{ justifyContent: "flex-end" }}>
        <Grid
          item
          xs={12}
          sm={12}
          md={12}
          lg={7}
          xl={7}
          style={{ textAlign: "-webkit-center", textAlignLast: "center" }}
        >
          <div data-aos="fade-right">
            <StyledCard
              style={{
                backgroundColor: "white",
                height: "auto",
                Width: "33.7rem",
                padding: "16px 19px",
                textshadow: "0 0 black",
                textAlignLast: "left",
              }}
            >
              <Grid container>
                <Grid item lg={2} sm={2}>
                  <Avatar
                    image={ThaiAkitechPro}
                    className="Thia"
                    style={{
                      marginTop: "20px",
                      width: "100px",
                      height: "100px",
                      text: "left",
                    }}
                  />
                </Grid>
                <Grid item lg={10} sm={12}>
                  <span>
                    <div style={{ color: "blue", fontSize: "1.8rem" }}>
                      บริษัท ไท อคิเทค โปร จำกัด
                    </div>
                    <div style={{ color: "black", fontSize: "1.2rem" }}>
                      เลขทะเบียน &nbsp;&nbsp;&nbsp;: 0905563000453 <br />
                      ประเภทธุรกิจ : นิติบุคคล <br />
                      ภาคธุรกิจ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : ภาคบริการ{" "}
                      <br />
                      เวลาทำการ &nbsp; &nbsp; : วันจันทร์ - วันศุกร์ 8:30 -
                      17:30
                    </div>
                  </span>
                  <div style={{ textAlign: "left" }}>
                    <Button
                      icon="pi pi-map-marker"
                      rounded
                      onClick={() =>
                        window.open(
                          "https://www.google.com/maps/dir/?api=1&destination=บริษัท+ไท+อคิเทค+โปร+จำกัด",
                          "_blank"
                        )
                      }
                      outlined
                      severity="info"
                      aria-label="User"
                      style={{ marginTop: "10px" }}
                    />
                    <span style={{ fontSize: "18px" }}>
                      &nbsp; 714/76 ตำบลสุรนารี อำเภอเมืองนครราชสีมา
                      จังหวัดนครราชสีมา 30000
                    </span>
                  </div>
                  <Grid>
                    <div style={{ textAlign: "left" }}>
                      <Grid item lg={12}>
                        <Grid>
                          <Button
                            icon="pi pi-envelope"
                            rounded
                            outlined
                            severity="info"
                            style={{ marginTop: "10px" }}
                            onClick={() =>
                              window.open(
                                "https://mail.google.com/mail/u/0/#inbox"
                              )
                            }
                            aria-label="User"
                          />
                          <span style={{ fontSize: "18px" }}>
                            &nbsp; thaiakitech@gmail.com
                          </span>
                        </Grid>
                        <Button
                          icon="pi pi-phone"
                          rounded
                          outlined
                          severity="info"
                          aria-label="User"
                          style={{ marginTop: "10px" }}
                          onClick={copyPhoneNumber}
                        />
                        <span style={{ fontSize: "18px" }}>
                          &nbsp; 099-489-7898 หรือ 044-210-299
                        </span>
                      </Grid>
                    </div>
                  </Grid>
                </Grid>
              </Grid>
              <Divider
                style={{
                  backgroundColor: "#0693e3",
                  height: "3.5px",
                  marginTop: "20px",
                  width: "auto",
                  marginBottom: "20px",
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center',  flexDirection: 'column' }}>
                <img
                  src={Line}
                  alt="Line"
                  style={{ width: "200px", height: "auto" }}
                />
              </div>
            </StyledCard>
          </div>
        </Grid>
        
      </Grid>
    </CustomCard>
  );
};

export default Achievements;
