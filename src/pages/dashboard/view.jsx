import React, { useEffect, useState } from "react";
import { Carousel } from "primereact/carousel";
import { Image } from "primereact/image";
import pn1 from "../../assets/Carousel/work/partner/pn1.png";
import pn2 from "../../assets/Carousel/work/partner/pn2.png";
import pn3 from "../../assets/Carousel/work/partner/pn3.png";
import pn4 from "../../assets/Carousel/work/partner/pn4.png";
import pn5 from "../../assets/Carousel/work/partner/pn5.png";
import pn6 from "../../assets/Carousel/work/partner/pn6.png";
import pn7 from "../../assets/Carousel/work/partner/pn7.png";
import pn8 from "../../assets/Carousel/work/partner/pn9.png";
import pn9 from "../../assets/Carousel/work/partner/pn10.png";
import BackG from "../../assets/Bg1432.jpg";
import Service from "./component/service";
import Anopage from "./component/anopage";
import Footer from "../../component/layout/footer";
import { Card, Stack, Grid } from "@mui/material";
import { styled } from "@mui/material/styles";
import AOS from "aos";
import "aos/dist/aos.css";
import Corlus from "./carousel";
import Video from "./video";
import "./component/dashboardbt.css";
import { Diversity1Outlined } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { ProjectModel } from "../../models";
import { CustomCard, StyledCard } from "./Style";
import { Divider } from "@mui/material";
import "./component/button.scss";
import Work from "./component/work";
import Image_null from "../../assets/img_null.jpeg";
import Security from "../../assets/trash/image.png";
import Network from "../../assets/trash/ax.png";
import Solar from "../../assets/trash/Solar.png";
import Ego from "../../assets/trash/Ego.png";
import Web from "../../assets/trash/Web.png";
import Chat from "../../assets/trash/Chat.png";
import "./component/font.css";

const project_model = new ProjectModel();

const MyCarousel = (props) => {
  const [projects, setProjects] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [globalFilter, setGlobalFilter] = useState("");
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    fetchData();
    AOS.init({
      duration: 1000, // ตัวอย่างการกำหนดค่าความเร็วในการเล่น animation เป็น 1 วินาที (1000 milliseconds)
    });
  }, []);

  const fetchData = async () => {
    try {
      const projects = await project_model.getProjectBy();
      setProjects(projects.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  const openImageModal = (image) => {
    setSelectedImage(image);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  const items4 = [
    { src: pn1, alt: "First slide" },
    { src: pn2, alt: "Second slide" },
    { src: pn3, alt: "Third slide" },
    { src: pn4, alt: "fourth slide" },
    { src: pn5, alt: "fifth slide" },
    { src: pn6, alt: "sixth slide" },
    { src: pn7, alt: "seventh slide" },
    { src: pn8, alt: "eighth slide" },
    { src: pn9, alt: "ninth slide" },
  ];

  const products = [
    { img: Security, title: "ระบบรักษาความปลอดภัย" },
    { img: Network, title: "ระบบเครือข่าย" },
    { img: Solar, title: "ระบบโซลาเซลส์" },
    { img: Ego, title: "Maintenance Service" },
    { img: Web, title: "Web Application" },
    { img: Chat, title: "บริการให้คำปรึกษา" },
  ];

  const itemTemplate2 = (item) => {
    return (
      <div
        className="carousel-item"
        style={{ display: "flex", justifyContent: "center" }}
      >
        <Image src={item.src} alt={item.alt} width="100%" />
      </div>
    );
  };

  const [value, setValue] = React.useState(2);
  const [showAlert, setShowAlert] = React.useState(false);

  const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) {
      return text;
    }
    return text.slice(0, maxLength) + "...";
  };


  

  return (
    <CustomCard className="bg-white">
      <Video />
      <div className="max-w-screen-xlg mx-auto">
      <div data-aos="fade-right">
        <Grid>
          <div data-aos="fade-right">
            <h1
              style={{
                marginTop: "100px",
                justifyContent: "center",
                color: "#003399",
                display: "flex",
                fontSize: "2.25rem", 
                fontWeight: "bold",
              }}
              id="partner"
            >
              บริการของเรา
            </h1>
            <h1
              style={{
                justifyContent: "center",
                display: "flex",
                color: "#666666",
                marginBottom: "50px",
                fontSize: "1.5rem", // Set the initial font size'
                textAlign: "center",
              }}
            >
              เราคือผู้เชี่ยวชาญด้านระบบความปลอดภัย
              อินเทอร์เน็ตและเว็บแอปพลิเคชัน
            </h1>
          </div>
        </Grid>
      </div>
      <Service />
      
      <div
        style={{
          textAlign: "center",
          padding: "50px",
        }}
      >
        <Grid container spacing={2}>
          <Grid item xs={12} md={1.2} sm={12}></Grid>

          <Grid
            item
            xs={12}
            md={4}
            sm={12}
            style={{ marginBottom: "50px", textAlign: "left" }}
          >
            <div data-aos="fade-right">
              <Stack direction="row" spacing={1} alignItems="center">
                <h1
                  style={{
                    fontSize: "14px",
                    marginBottom: "10px",
                    fontWeight: "bold",
                  }}
                  className="text-custom-navy"
                >
                  สัมผัสนวัตกรรมใหม่
                </h1>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <h1
                  style={{
                    marginTop: "5px",
                    textAlign: "left",
                    fontSize: "40px",
                    fontWeight: "bold",
                  }}
                >
                  ไท อคิเทค โปร <br /> ยกระดับคุณภาพชีวิตด้วย <br />{" "}
                  เทคโนโลยีที่ทันสมัย
                </h1>
              </Stack>
            </div>
          </Grid>
          <Grid item xs={12} md={2} sm={12}></Grid>
          <Grid
            item
            xs={12}
            md={4}
            sm={12}
            style={{ marginBottom: "50px", textAlign: "left" }}
          >
            <div data-aos="fade-left">
              <h1
                style={{
                  marginBottom: "10px",
                  textAlign: "left",
                  fontWeight: "bold",
                }}
                className="text-2xl"
              >
                ผู้พัฒนาระบบด้านเทคโนโลยีการใช้งานที่ <br />
                หลากหลายตอบโจทย์ความต้องการแบบ <br />
                ครบวงจร ยกระดับมาตรฐานการให้บริการนวัตกรรม
                เพื่อสร้างคุณค่าให้กับลูกค้า บริษัท และสังคม
              </h1>
            </div>
          </Grid>
        </Grid>
      </div>
      <Anopage />
      <div
        style={{
          marginTop: "40px",
          justifyContent: "center",
          color: "#666666",
          display: "flex",
          fontWeight: "bold",
          marginBottom: "100px",
        }}
        data-aos="fade-up"
      >
      </div>
      <style>
        {`
        .p-carousel-indicator {
          display: none;
        }
      `}
      </style>
      </div>
      <Footer />
    </CustomCard>
  );
};

export default MyCarousel;
