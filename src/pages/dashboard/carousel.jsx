import React, { useState, useEffect, useRef } from "react";
import { Typography, Modal } from "@mui/material";
import AOS from "aos";
import ban1 from "../../assets/Carousel/ban1.jpg";
import ban2 from "../../assets/Carousel/ban3.jpeg";
import ban3 from "../../assets/Banner91.png";
import "aos/dist/aos.css";
import { Carousel } from "primereact/carousel";
import { Image } from "primereact/image";
import { Button } from "primereact/button";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import "./component/carousel.css"; // อัปเดตเส้นทางนี้ตามที่ต้องการ
import { Link } from "react-router-dom";
import Wip1 from "../../assets/WIp1.jpg";
import Wip2 from "../../assets/Wip2.jpg";
import Wip3 from "../../assets/Wip3.jpg";
import Wip4 from "../../assets/Wip4.jpg";
import Wip5 from "../../assets/Wip5.jpg";
import Wip6 from "../../assets/Wip6.jpg";
import { StyledCard, CustomCard, RotatedCard } from "./Style";
import { Container, Grid, Divider, Card } from "@mui/material";
import { UserModel } from "../../models";
import UploadFile from "../../component/custom_component/upload";



const user_model = new UserModel();
 
const Carousell = () => {
  const [items, setItems] = useState([
    { id: 1, src: ban1, alt: "First slide" },
    { id: 2, src: ban2, alt: "Second slide" },
    { id: 3, src: ban1, alt: "Third slide" },
    { id: 4, src: ban2, alt: "Fourth slide" },
  ]);
  const links = [
    { url: "/about", image: Wip1 },
    { url: "/mycustomer", image: Wip2 },
    { url: "/partner", image: Wip3 },
    { url: "/datacontact", image: Wip4 },
    { url: "/contact", image: Wip5 },
    { url: "/profile", image: Wip6 },
  ];
  const [modalOpen, setModalOpen] = useState(false);
  const fileInputRef = useRef(null);
  let username = localStorage.getItem("username");

  useEffect(() => {
    AOS.init({ duration: 4000 });
  }, []);

  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const handleImageSelection = (e) => {
    const files = e.target.files;
    const newImages = Array.from(files).map((file, index) => ({
      id: items.length + index + 1,
      src: URL.createObjectURL(file),
      alt: file.name,
    }));
    setItems([...items, ...newImages]);
  };

  const handleDeleteImage = (itemId) => {
    const updatedItems = items.filter((item) => item.id !== itemId);
    setItems(updatedItems);
  };

  const itemTemplate = (item) => {
    return <Image src={item.src} alt={item.alt} width="100%" />;
  };

  const thumbnailTemplate = (item) => {
    return (
      <div style={{ position: "relative" }}>
        <img
          src={item.src}
          alt={item.alt}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <IconButton
          onClick={() => handleDeleteImage(item.id)}
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            color: "red",
          }}
        >
          <DeleteIcon />
        </IconButton>
      </div>
    );
  };

  return (
    <Card data-aos="fade-up">
      <Card
        style={{
          width: "auto",
          height: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: 'transparent', boxShadow: 'none'
        }}
        id="home"
      >
        <Carousel
          value={items}
          itemTemplate={itemTemplate}
          style={{ width: "100%", height: "100%" , marginTop : "20px"
          }}
          circular={true}
          autoplayInterval={3000}
        />
      {/* {username !== null && (
        <button
          className="button-57"
          role="button"
          style={{ alignSelf: "flex-end", width: "7rem" }}
          onClick={handleOpenModal}
        >
          <span className="text">แก้ไข</span>
          <span>
            For <br />
            Edit
          </span>
        </button>
      )} */}
      </Card>
        <Modal open={modalOpen} onClose={handleCloseModal}>
          <Card
            sx={{
              width: "90rem",
              height: "70rem",
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              bgcolor: "background.paper",
              boxShadow: 24,
              p: 4,
              maxWidth: "90%",
              maxHeight: "90%",
              overflow: "auto",
            }}
          >
            <Typography variant="h6" component="h2" gutterBottom>
              Edit Carousel
            </Typography>
            <UploadFile sx={{ marginTop: 2 }}>
              Upload Images
              <input
                type="file"
                multiple
                hidden
                ref={fileInputRef}
                onChange={handleImageSelection}
              />
            </UploadFile>
            <div
              style={{ display: "flex", flexWrap: "wrap", marginTop: "20px" }}
            >
              {items.map((item) => (
                <div key={item.id} style={{ margin: "10px" }}>
                  {thumbnailTemplate(item)}
                </div>
              ))}
            </div>
          </Card>
        </Modal>
      {/* <Divider
            style={{
              position: "relative",
              backgroundColor: "black",
              height: "4px",
              margin: "50px 0 20px",
              width: "auto",
            }}
          />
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
      </Grid> */}
    </Card>
  );
};

export default Carousell;
