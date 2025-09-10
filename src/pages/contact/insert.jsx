import React, { useState, useRef, useEffect } from "react";
import {
  Button,
  Grid,
  OutlinedInput,
  Paper,
  Box,
  Card,
  Divider,
} from "@mui/material";
import { Toast } from "primereact/toast";
import { Link } from "react-router-dom";
import { Dialog } from "primereact/dialog";
import SendIcon from "@mui/icons-material/Send";
import CancelIcon from "@mui/icons-material/Cancel";
import Footer from "../../component/layout/footer";
import ContactModel from "../../models/base/contact.model";
import wallpaper from "../../assets/Carousel/wallper.jpg";
import wallpaper1 from "../../assets/Carousel/wallper1.jpg";
import BackG from "../../assets/Bg1432.jpg";
import styled from "styled-components";
import AOS from "aos";
import "aos/dist/aos.css";
import "../../component/css/button.css";

AOS.init({
  duration: 1000, // ตัวอย่างการกำหนดค่าความเร็วในการเล่น animation เป็น 1 วินาที (1000 milliseconds)
});

const contactModel = new ContactModel();

const CustomCard = styled(Card)`
  background-image: white;
  background-size: cover;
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

const ContactPage = () => {
  const username = localStorage.getItem("username");
  const [insertContactDialog, setInsertContactDialog] = useState(false);
  const toast = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    phonenum: "",
    email: "",
    detail: "",
    status: "1",
  });
  const [isDataSubmitted, setIsDataSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const isValidForm = () => {
    return (
      formData.name &&
      formData.subject &&
      formData.phonenum &&
      formData.email &&
      formData.detail
    );
  };

  const showWarn = () => {
    toast.current.show({
      severity: "warn",
      summary: "Warning",
      detail: "โปรดกรอกข้อมูล",
      life: 3000,
    });
  };

  const hideInsertContactDialog = () => {
    setInsertContactDialog(false);
  };

  const confirmInsertContact = () => {
    setInsertContactDialog(true);
  };

  const showSuccess = () => {
    toast.current.show({
      severity: "success",
      summary: "Success",
      detail: "ส่งข้อมูลสำเร็จ",
      life: 3000,
    });
  };

  useEffect(() => {
    if (isDataSubmitted) {
      showSuccess();
      setIsDataSubmitted(false); // reset state
    }
  }, [isDataSubmitted]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValidForm()) {
      showWarn(); // แสดง warning ถ้าข้อมูลไม่ครบ
      return;
    }
    try {
      // ส่งข้อมูลไปยัง API
      await contactModel.insertContact(formData);
      console.log("Data inserted successfully");

      // ล้างฟอร์มหลังจากส่ง
      setFormData({
        name: "",
        subject: "",
        phonenum: "",
        email: "",
        detail: "",
      });

      setIsDataSubmitted(true);
      setInsertContactDialog(false);
    } catch (error) {
      console.error("Error inserting data:", error);
    }
  };

  const insertDataDialogFooter = (
    <React.Fragment>
      <Button
        variant="outlined"
        onClick={handleSubmit}
        style={{ marginRight: "10px" }}
        startIcon={<SendIcon />}
      >
        ตกลง
      </Button>
      <Button
        variant="outlined"
        onClick={hideInsertContactDialog}
        startIcon={<CancelIcon />}
        color="error"
      >
        ยกเลิก
      </Button>
    </React.Fragment>
  );

  return (
    <div>
      <CustomCard>
        <div style={{ padding: "25px 25px" }}>
          <Toast ref={toast} />
          <Grid container style={{justifyContent: "center"}}>
            <Grid item md={0.5} sm={1}></Grid>
            <Grid item md={6}>
              <Grid container>
                <div data-aos="fade-right">
                  
                  <div style={{ marginBottom: "20px" }}>
                    <div style={{ marginBottom: "1rem", marginTop: "1rem" }}>
                      {/* <h2 style={{color: "#4A96E6"}}>ติดต่อ</h2>
                      <Divider
                        style={{
                          position: "relative",
                          backgroundColor: "#0693e3",
                          height: "4px",
                          margin: "20px 0",
                          width: "38rem",
                        }}
                      /> */}
                    </div>
                    <Grid item xs={12} md={12}>
                      <form onSubmit={handleSubmit}>
                        <Grid container spacing={3}>
                          <Grid item xs={12} md={10} sm={12}>
                            <label htmlFor="name" className="text-blue-600">ชื่อ - นามสกุล</label>
                            <OutlinedInput
                              className={"inputbox"}
                              id="name"
                              name="name"
                              type="text"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              fullWidth
                            />
                          </Grid>
                          <Grid item xs={12} md={10} sm={12}>
                            <label htmlFor="subject" style={{color: "#4A96E6"}}>E-Mail
                            </label>
                            <OutlinedInput
                              id="subject"
                              name="subject"
                              type="text"
                              value={formData.subject}
                              onChange={handleChange}
                              required
                              fullWidth
                            />
                          </Grid>
                          <Grid item xs={12} md={10} sm={12}>
                            <label htmlFor="phonenum" style={{color: "#4A96E6"}}>เบอร์โทรติดต่อ</label>
                            <OutlinedInput
                              id="phonenum"
                              name="phonenum"
                              type="text"
                              value={formData.phonenum}
                              onChange={handleChange}
                              required
                              fullWidth
                            />
                          </Grid>
                          <Grid item xs={12} md={10} sm={12}>
                            <label htmlFor="email" style={{color: "#4A96E6"}}>ชื่อบริษัท | หน่วยงาน</label>
                            <OutlinedInput
                              id="email"
                              name="email"
                              type="text"
                              placeholder="example@gmail.com"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              fullWidth
                            />
                          </Grid>
                          <Grid item xs={12} md={10} sm={12}>
                            <label htmlFor="detail" style={{color: "#4A96E6"}}>ความต้องการ</label>
                            <OutlinedInput
                              id="detail"
                              name="detail"
                              type="text"
                              value={formData.detail}
                              onChange={handleChange}
                              required
                              fullWidth
                              multiline
                              rows={6}
                            />
                          </Grid>
                          {username !== null && (
                            <Grid item xs={4} md={3} sm={3}>
                              <Button
                                className={"btn"}
                                component={Link}
                                to="/contact/view"
                                variant="contained"
                                fullWidth
                                style={{ backgroundColor: "#8B8386" }}
                              >
                                ดูข้อมูล
                              </Button>
                            </Grid>
                          )}
                          <Grid item md={5} xs={4} sm={6}></Grid>
                          <Grid item xs={4} md={2} sm={3}>
                            <Button
                              fullWidth
                              onClick={confirmInsertContact}
                              className={"btn"}
                              variant="contained"
                              style={{ backgroundColor: "#191970" }}
                            >
                              ส่ง
                            </Button>
                          </Grid>
                        </Grid>
                      </form>
                    </Grid>
                  </div>
                </div>
              </Grid>
            </Grid>
            {/* <Grid item md={5.5} sm={12} xs={12} >
            <div data-aos="fade-left">
              <Grid container>
                <div>
                  <div style={{ marginTop: "1rem" }}>
                    <Grid item xs={12} md={12}>
                      <div
                        style={{
                          width: "100%",
                          height: "400px",
                          marginBottom: "5px",
                          marginTop: "2rem",
                          justifyContent: "center",
                          display: "flex",
                        }}
                      >
                        <iframe
                          width="600px"
                          height="100%"
                          src="https://www.google.com/maps/embed/v1/place?key=AIzaSyA8_Zs4UJy-HUw8Lc17gxMOxrhNF7pEqCI&q=บริษัท+ไท+อคิเทค+โปร+จำกัด"
                          style={{ border: "2px solid black" }}
                        ></iframe>
                      </div>
                    </Grid>
                  </div>
                  <Grid container spacing={3} style={{ marginBottom: "5rem" }}>
                    <Grid item sm={1}></Grid>
                    <Grid item xs={12} md={12} sm={10}>
                      <h2>ช่องทางการติดต่อ</h2>
                      <Divider
                        style={{
                          position: "relative",
                          backgroundColor: "#0693e3",
                          height: "4px",
                          margin: "10px 0",
                          width: "10rem",
                        }}
                      />
                      <h2 style={{ color: "navy", fontSize: "25px" }}>ที่อยู่</h2>
                      <h3 style={{ fontSize: "17px" }}>
                        714/76 หมู่ที่ 10 ตำบล สุรนารี อำเภอ เมือง{" "}
                      </h3>
                      <h3 style={{ fontSize: "17px" }}>
                        จังหวัด นครรราชสีมา 30000{" "}
                      </h3>
                      <h3 style={{ fontSize: "17px" }}>
                        เลขที่ใบกำกับภาษี 0905563000453{" "}
                      </h3>
                      <h2
                        style={{
                          color: "navy",
                          fontSize: "25px",
                          marginTop: "10px",
                        }}
                      >
                        เบอร์โทร
                      </h2>
                      <h3 style={{ fontSize: "17px" }}>
                        +66 9 489 7898 หรือ 044 210 299{" "}
                      </h3>
                      <h2
                        style={{
                          color: "navy",
                          fontSize: "25px",
                          marginTop: "10px",
                        }}
                      >
                        เวลาทำการ:
                      </h2>
                      <h3 style={{ fontSize: "17px" }}>
                        จันทร์ - ศุกร์ 8:30 - 17:30{" "}
                      </h3>
                    </Grid>
                  </Grid>
                </div>
                <Grid item sm={1}></Grid>
              </Grid>
              </div>
            </Grid> */}
          </Grid>
        </div>
        <Dialog
          visible={insertContactDialog}
          style={{ width: "32rem" }}
          breakpoints={{ "960px": "75vw", "641px": "90vw" }}
          header="Confirm"
          modal
          footer={insertDataDialogFooter}
          onHide={hideInsertContactDialog}
        >
          <div className="confirmation-content">
            <i
              className="pi pi-exclamation-triangle mr-3"
              style={{ fontSize: "2rem" }}
            />
            <span>
              ยืนยันที่จะส่ง <b>{formData.name}</b>?
            </span>
          </div>
        </Dialog>
        <div className="text-center  text-blue-700">@2024 - Thai Akitech Pro co.Ltd | All rights Reserved
        </div>
        <Footer />
      </CustomCard>
    </div>
  );
};

export default ContactPage;
