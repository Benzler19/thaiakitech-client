import React from "react";
import {
  Container,
  Grid,
  Divider,
  Card,
  CardContent,
  Typography,
  CardMedia,
} from "@mui/material";
import AOS from "aos";
import "aos/dist/aos.css";
import styled from "styled-components";
import chat from "../../../assets/Carousel/work/service/chat.png";
import api from "../../../assets/Carousel/work/service/api.png";
import gear from "../../../assets/Carousel/work/service/gear.png";
import internet from "../../../assets/Carousel/work/service/internet.png";
import cctv from "../../../assets/Carousel/work/service/cctv.png";
import tool from "../../../assets/Carousel/work/service/tool.png";
import BackG from "../../../assets/Bg1432.jpg";
import { StyledCard } from "../Style";

AOS.init({
  duration: 1000,
});

const CustomCard = styled(Card)`
  background-image: url(${BackG});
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

const service = () => {
  return (
    <Card style={{ backgroundColor: "transparent", boxShadow: "none" }}>
      <div data-aos="fade-up">
        <Grid
          container
          spacing={3}
          style={{
            justifyContent: "center",
            marginBottom: "15px",
            marginTop: "10px",
          }}
        >
          <Grid item xs={10} sm={6} md={4} lg={3}>
            <Card className="shadow-xl mb-10 hover:shadow-2xl ">
              <Card style={{ height: "270px" }}>
                <div
                  style={{
                    justifyContent: "center",
                    alignItems: "center",
                    display: "flex",
                    marginTop: "25px",
                  }}
                >
                  <img src={cctv} alt="cctv" />
                </div>
                <CardContent>
                  <Divider
                    style={{
                      position: "relative",
                      backgroundColor: "#0693e3",
                      height: "1px",
                      margin: "auto",
                      width: "10rem",
                    }}
                  />
                  <div style={{ marginTop: "10px", textAlign: "center" }}>
                    <Typography
                      gutterBottom
                      variant="h5"
                      component="div"
                      style={{ color: "#003399", fontSize: "21px" }}
                    >
                      CCTV and Security
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      เสริมสร้างความปลอดภัยภายในองค์กรทุกขนาด
                      เราทำงานร่วมกับพาร์ทเนอร์ชั้นนำเพื่อให้องค์กรมีความปลอดภัย
                    </Typography>
                  </div>
                </CardContent>
              </Card>
            </Card>
          </Grid>
          <Grid item xs={10} sm={6} md={4} lg={3}>
            <Card className="shadow-xl mb-10 hover:shadow-2xl">
              <Card style={{ height: "270px" }}>
                <div
                  style={{
                    justifyContent: "center",
                    alignItems: "center",
                    display: "flex",
                    marginTop: "25px",
                  }}
                >
                  <img src={internet} alt="internet" />
                </div>
                <CardContent>
                  <Divider
                    style={{
                      position: "relative",
                      backgroundColor: "#0693e3",
                      height: "1px",
                      margin: "auto",
                      width: "10rem",
                    }}
                  />
                  <div style={{ marginTop: "10px", textAlign: "center" }}>
                    <Typography
                      gutterBottom
                      variant="h5"
                      component="div"
                      style={{ color: "#003399", fontSize: "21px" }}
                    >
                      Internet and Network
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      ทีมวิศวกรระบบอินเทอร์เน็ตสามารถช่วยออกแบบระบบเน็ตเวิร์คระดับองค์กรทุกขนาดเพื่อการทำงานที่สะดวกและรวดเร็ว
                    </Typography>
                  </div>
                </CardContent>
              </Card>
            </Card>
          </Grid>
          <Grid item xs={10} sm={6} md={4} lg={3}>
            <Card className="shadow-xl mb-10 hover:shadow-2xl">
              <Card style={{ height: "270px" }}>
                <div
                  style={{
                    justifyContent: "center",
                    alignItems: "center",
                    display: "flex",
                    marginTop: "25px",
                  }}
                >
                  <img src={api} alt="api" />
                </div>
                <CardContent>
                  <Divider
                    style={{
                      position: "relative",
                      backgroundColor: "#0693e3",
                      height: "1px",
                      margin: "auto",
                      width: "10rem",
                    }}
                  />
                  <div style={{ marginTop: "10px", textAlign: "center" }}>
                    <Typography
                      gutterBottom
                      variant="h5"
                      component="div"
                      style={{ color: "#003399", fontSize: "21px" }}
                    >
                      Web Application
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      ทีมวิศวกรมีความเชี่ยวชาญด้านการพัฒนาเว็บแอป
                      พลิเคชันทุกแพลตฟอร์มออกแบบวางระบบการทำงาน ร่วมถึงออกแบบ ERP
                      ระบบในองค์กรทุกขนาด
                    </Typography>
                  </div>
                </CardContent>
              </Card>
            </Card>
          </Grid>
        </Grid>
      </div>

      <div data-aos="fade-up">
        <Grid container spacing={2} style={{ justifyContent: "center" }}>
          <Grid item xs={10} sm={6} md={4} lg={3}>
            <Card className="shadow-xl mb-10 hover:shadow-2xl">
              <Card style={{ height: "270px" }}>
                <div
                  style={{
                    justifyContent: "center",
                    alignItems: "center",
                    display: "flex",
                    marginTop: "25px",
                  }}
                >
                  <img src={tool} alt="api" />
                </div>
                <CardContent>
                  <Divider
                    style={{
                      position: "relative",
                      backgroundColor: "#0693e3",
                      height: "1px",
                      margin: "auto",
                      width: "10rem",
                    }}
                  />
                  <div style={{ marginTop: "10px", textAlign: "center" }}>
                    <Typography
                      gutterBottom
                      variant="h5"
                      component="div"
                      style={{ color: "#003399", fontSize: "21px" }}
                    >
                      Maintenance Service Agreement
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      บริการดูแลและบำรุงรักษาเครื่องคอมพิวเตอร์แม่ข่าย
                      เครื่องลูกข่าย หรือ Workstation ตลอดจนระบบโปรแกรมใช้งานต่างๆ
                      กล้องวงจรปิด ระบบเน็ตเวิร์ค ให้อยู่ในสภาพพร้อมใช้งานตลอดเวลา
                    </Typography>
                  </div>
                </CardContent>
              </Card>
            </Card>
          </Grid>
          <Grid item xs={10} sm={6} md={4} lg={3}>
            <Card className="shadow-xl mb-10 hover:shadow-2xl">
              <Card style={{ height: "270px" }}>
                <div
                  style={{
                    justifyContent: "center",
                    alignItems: "center",
                    display: "flex",
                    marginTop: "25px",
                  }}
                >
                  <img src={gear} alt="gear" />
                </div>
                <CardContent>
                  <Divider
                    style={{
                      position: "relative",
                      backgroundColor: "#0693e3",
                      height: "1px",
                      margin: "auto",
                      width: "10rem",
                    }}
                  />
                  <div style={{ marginTop: "10px", textAlign: "center" }}>
                    <Typography
                      gutterBottom
                      variant="h5"
                      component="div"
                      style={{ color: "#003399", fontSize: "21px" }}
                    >
                      Installing
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      ติดตั้งกล้องวงจรปิด ระบบอินเทอร์เน็ต วางแผนงานการทำงาน
                      และนำเทคโนโลยีที่ทันสมัยเพื่อลูกค้าในองค์กรทุกขนาดพร้อมทั้งดูแลตลอด
                      24 ชม.
                    </Typography>
                  </div>
                </CardContent>
              </Card>
            </Card>
          </Grid>
          <Grid item xs={10} sm={6} md={4} lg={3}>
            <Card className="shadow-xl mb-10 hover:shadow-2xl">
              <Card style={{ height: "270px" }}>
                <div
                  style={{
                    justifyContent: "center",
                    alignItems: "center",
                    display: "flex",
                    marginTop: "25px",
                  }}
                >
                  <img src={chat} alt="chat" />
                </div>
                <CardContent>
                  <Divider
                    style={{
                      position: "relative",
                      backgroundColor: "#0693e3",
                      height: "1px",
                      margin: "auto",
                      width: "10rem",
                    }}
                  />
                  <div style={{ marginTop: "10px", textAlign: "center" }}>
                    <Typography
                      gutterBottom
                      variant="h5"
                      component="div"
                      style={{ color: "#003399", fontSize: "21px" }}
                    >
                      Consult
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      ปรึกษาสอบถามปัญหาการใช้งานหรือการติดตั้งโดยวิศวกรที่มีประสบการณ์มากกว่า
                      20 ปี ช่วยเหลือแนะนำและแก้ปัญหาในองค์กร
                    </Typography>
                  </div>
                </CardContent>
              </Card>
            </Card>
          </Grid>
        </Grid>
      </div>
    </Card>
  );
};

export default service;
