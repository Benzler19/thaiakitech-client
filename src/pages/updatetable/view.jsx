import React, { useState, useRef, useEffect } from "react";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import OutlinedInput from "@mui/material/OutlinedInput";
import Paper from "@mui/material/Paper";
import ContactModel from "../../models/base/contact.model";
import { Toast } from "primereact/toast";
import { Link } from "react-router-dom";

const contactModel = new ContactModel();

const ContactPage = (props) => {
    console.log('props', props)
    console.log("grfdy");
  let username = localStorage.getItem("username");

  const toast = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    phonenum: "",
    Email: "",
    detail: "",
  });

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
      formData.Email &&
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

  const [isDataSubmitted, setIsDataSubmitted] = useState(false);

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
        Email: "",
        detail: "",
      });

      setIsDataSubmitted(true);
    } catch (error) {
      console.error("Error inserting data:", error);
    }
  };

  return (
    <div style={{ padding: "25px 25px" }}>
      <Toast ref={toast} />
      <Grid container style={{ justifyContent: "center" }}>
        <Grid item md={6}>
          <Grid container>
            <Grid item xs={12} md={12}>
              <div
                style={{
                  marginBottom: "50px",
                  marginLeft: "20px",
                  marginTop: "1rem",
                  borderBottom: "1px groove",
                }}
              >
                <h2>Contact</h2>
              </div>
              <form onSubmit={handleSubmit}>
                <Grid
                  container
                  spacing={3}
                  alignItems="flex-start"
                  justifyContent="flex-end"
                >
                  <Grid item xs={12} md={6}>
                    <label htmlFor="name">ชื่อ</label>
                    <OutlinedInput
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <label htmlFor="subject">หัวข้อ</label>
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
                  <Grid item xs={12} md={6}>
                    <label htmlFor="phonenum">เบอร์โทร</label>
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
                  <Grid item xs={12} md={6}>
                    <label htmlFor="Email">Email</label>
                    <OutlinedInput
                      id="Email"
                      name="Email"
                      type="text"
                      placeholder="example@gmail.com"
                      value={formData.Email}
                      onChange={handleChange}
                      required
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={12} md={12}>
                    <label htmlFor="detail">รายละเอียด</label>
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
                  <Grid item xs={12} md={3}>
                    {username !== null && (
                      <Button
                        component={Link}
                        to="/viewtable"
                        variant="contained"
                        fullWidth
                      >
                        ดูข้อมูล
                      </Button>
                    )}
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <Button
                      type="submit"
                      variant="contained"
                      severity="success"
                      fullWidth
                      onClick={handleSubmit}
                    >
                      ส่ง
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </div>
  );
};

export default ContactPage;