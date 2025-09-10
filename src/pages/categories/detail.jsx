import React, { useState, useEffect, useRef } from "react";
import { Image } from "primereact/image";
import Image_null from "../../assets/img_null.jpeg";
import { StyledCard, CustomCard } from "./component/style";
import { Divider } from "@mui/material";
import "./component/pagecate.css";
import { useParams } from "react-router-dom";
import { ProjectModel } from "../../models";
import Header from "./component/header";
import Footer from "../../component/layout/footer";
import { Card } from "@material-tailwind/react";
import { Galleria } from 'primereact/galleria';


const project_model = new ProjectModel();

const View = () => {
  const { uuid } = useParams();
  const toast = useRef(null);
  const [loading, setLoading] = useState(true);
  const [state, setState] = useState({
    project_name: "",
    description: "",
    update_date: "",
  });
  const [project, setProject] = useState({ state });
  const [images, setImages] = useState(null);

  let fetchData = async () => {
    const project = await project_model.getProjectById({
      project_table_uuid: uuid,
    });
    setProject(project.data[0]);
  };

  useEffect(() => {
    fetchData();
    setLoading(false); // ตั้งค่า loading เมื่อโหลดเสร็จสมบูรณ์
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }



  return (
    <div>
      <Header />

      <CustomCard style={{ padding: "25px" }}>
        <Card
          className="card"
          style={{
            backgroundColor: "white",
            textAlign: "left",
            height: "100%",
            width: "100%",
            marginBottom: "2rem",
            padding: "20px",
            boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
            display: "flex",
          }}
        >
          <div
            className="card-left"
            style={{ width: "40%", paddingRight: "10px" }}
          >
            <Image
              className="card"
              src={project.picture || Image_null}
              alt="Project Image"
              width="100%"
              height="85%"
            />
          </div>
          <div
            className="card-right"
            style={{ width: "60%", padding: "20px 25px" }}
          >
            <h2 style={{ fontSize: "2rem" }}>ชื่อโครงการ</h2>
            <h1 style={{ fontSize: "1.7rem" }}>
              {project.project_name || "โครงการ..."}
            </h1>
            <span style={{ fontSize: "2rem"}}>
            <div>
              วันที่ {project.update_date || "วันที่.."}
            </div>
            </span>
            <Divider
              variant="middle"
              style={{ backgroundColor: "black", height: "2px", width: "100%" }}
            />
            <h3 style={{ fontSize: "1.7rem" }}>รายละเอียด :</h3>
            <p style={{ fontSize: "1.1rem" }}>
              {" "}
              {project.description || "รายละเอียด..."}
            </p>
          </div>
        </Card>
      </CustomCard>
      <Footer />
    </div>
  );
};

export default View;
