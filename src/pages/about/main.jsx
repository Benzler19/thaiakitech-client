import React, { useEffect } from "react";
import { Timeline } from "primereact/timeline";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import "../../component/css/TimelineDemo.css";
import banm from "../../assets/Carousel/about/banm.png";
import { FontStyle } from "quill";
import "primeicons/primeicons.css";
import jodtabean from "../../assets/Carousel/about/jodtabean.jpeg";
import AOS from "aos";
import "aos/dist/aos.css";
import { CustomCard, StyledCard } from "./components/aboutyou";
import { Grid, Stack } from "@mui/material";
import about from "../../assets/about.jpg";
import Thaiakitech from "../../assets/ThaiAkitechPro.png";
import "./components/animetype.css";
import Ac from "../../assets/ac.png";

AOS.init({
  duration: 1000, // ตัวอย่างการกำหนดค่าความเร็วในการเล่น animation เป็น 1 วินาที (1000 milliseconds)
});

const Main = () => {
  useEffect(() => {
    const typewriterElements = document.querySelectorAll(
      ".animation-typer span"
    );

    typewriterElements.forEach((element, index) => {
      const delay = `${index * 2}s`; // หน่วงเวลาแต่ละบรรทัด 2 วินาที
      element.style.animation = `typewritering 2s steps(44) ${delay} 1 normal both, blinkTextCursers 500ms steps(44) infinite normal`;
    });
  }, []);

  const events = [
    {
      status: (
        <div
          style={{
            font: "menu",
            color: "#2C93F9",
            fontSize: "2rem",
            fontWeight: "bold",
          }}
        >
          บริษัท ไท อคิเทค โปร จำกัด
        </div>
      ),
      description: (
        <div style={{ font: "menu", fontSize: "1.1rem", color: "Gray" }}>
          จดทะเบียน 15 มกราคม 2563 <br /> ชื่อนิติบุคคล THAI AKITECH PRO COMPANY
          LIMITED
        </div>
      ),
      date: "15/10/2020 10:30",
      icon: "pi pi-home ",
      color: "black",
      image: "jodtabean.jpg",
    },
    {
      status: (
        <div
          style={{
            font: "menu",
            color: "#2C93F9",
            fontSize: "2rem",
            fontWeight: "bold",
          }}
        >
          ข้อมูลธุรกิจของ บริษัท ไท อคิเทค โปร จำกัด
        </div>
      ),
      description: (
        <div style={{ font: "menu", fontSize: "1.1rem", color: "Gray" }}>
          หมวดธุรกิจ (A-U) M : กิจกรรมวิชาชีพวิทยาศาสตร์และกิจกรรมทาง วิชาการ{" "}
          <br />
          กลุ่มธุรกิจ (TSIC) 71102 :
          กิจกรรมงานวิศวกรรมและการให้คำปรึกษาทางด้านเทคนิค
        </div>
      ),
      date: "15/10/2020 14:00",
      icon: "pi pi-spin pi-cog",
      color: "black",
    },

    {
      status: (
        <div
          style={{
            font: "menu",
            color: "#2C93F9",
            fontSize: "2rem",
            fontWeight: "bold",
          }}
        >
          วัตถุประสงค์
        </div>
      ),
      description: (
        <div style={{ font: "menu", fontSize: "1.2rem", color: "Gray" }}>
          กิจกรรมงานวิศวกรรมและการให้คำปรึกษาทางด้านเทคนิค ที่เกี่ยวข้อง
        </div>
      ),
      date: "16/10/2020 10:00",
      icon: "pi pi-spin pi-star-fill",
      color: "black",
    },
  ];

  const customizedMarker = (item) => {
    return (
      <span
        className="flex w-6 h-auto   py-1 rounded-full align-items-center justify-center text-white border-full z-1 shadow-1"
        style={{ backgroundColor: item.color }}
      >
        <i className={item.icon}></i>
      </span>
    );
  };

  const customizedContent = (item) => {
    return (
      <div data-aos="fade-up">
        <StyledCard
          style={{
            marginTop: "1rem",
            backgroundColor: "Whitesmoke",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
          }}
          title={item.status}
        >
          {item.image && (
            <img 
              src={Thaiakitech} 
              alt={item.name} 
              style={{ display: "block", margin: "0 auto" }} 
              width="100%" 
            />
          )}
          {item.description && <div>{item.description}</div>}
        </StyledCard>
      </div>
    );
  };
  
  return (
    <div
      style={{
        textAlign: "center",
        padding: "5px",
      }}
      className="max-w-screen-2xl mx-auto"
    >
      <Grid container spacing={2} style={{ marginTop: "20px"}}>
      <Grid
          item
          xs={12}
          md={0.5}
          sm={12}
          style={{ marginBottom: "50px", textAlign: "left", }}
        ></Grid>
        <Grid
          item
          xs={12}
          md={7}
          sm={12}
          style={{ marginBottom: "50px", textAlign: "left", }}
        >
          <div data-aos="fade-right">
            <h5 className="text-custom-blue text-left text-5xl mb-3 mt-2 justify-center"
            >
              เกี่ยวกับเรา
            </h5>
            <h2 className="text-2xl text-custom-blue text-left">
              เราคือบริษัทที่ใช้ทักษะความรู้ด้าน วิทยาศาสตร์ เทคโนโลยี
              และวิศวกรรม ที่ <br />
              เชี่ยวชาญการทำงานมากกว่่า 20 ปี โครงการสำรวจออกแบบ ติดตั้งและให้{" "}
              <br />
              บริการ ระบบคอมพิวเตอร์ เทคโนโลยี ระบบรักษาความปลอดภัย
              ระบบเครือข่าย <br />
              ภายในองค์กรและพัฒนาผลิตภัณฑ์ดิจิตอล แพลตฟอร์มออนไลน์ สำหรับองค์กร
            </h2>
          </div>
        </Grid>
        <Grid
          item
          xs={12}
          md={0.5}
          sm={12}
          style={{ marginBottom: "50px", textAlign: "left", }}
        ></Grid>
        <Grid item xs={12} md={4} sm={12}>
          <div data-aos="fade-left">
            <h5 className="text-custom-blue text-left text-5xl mb-3 justify-center">
              บริการของเรา
            </h5>
            <div className="text-custom-blue text-left text-2xl flex flex-col justify-center">
              <p className="mb-2">วิทยาศาสตร์ เทคโนโลยี วิศวกรรม</p>
              <p className="mb-2">ระบบรักษาความปลอดภัย</p>
              <p className="mb-2">ระบบเครือข่าย</p>
              <p className="mb-2">พัฒนาผลิตภัณฑ์ดิจิตอล</p>
            </div>
          </div>
        </Grid>
      </Grid>
      <Timeline
        value={events}
        align="alternate"
        className="customized-timeline mt-5"
        marker={customizedMarker}
        content={customizedContent}
      />
    </div>
  );
};
export default Main;
