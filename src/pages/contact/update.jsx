import React, { useState, useRef, useEffect } from "react";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import OutlinedInput from "@mui/material/OutlinedInput";
import Paper from "@mui/material/Paper";
import ContactModel from "../../models/base/contact.model";
import { Toast } from "primereact/toast";
import { Link, useParams, useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

import { statusEnum } from "../../component/custom_component/enum";

const contact_model = new ContactModel();

const Update = (props) => {
  const navigate = useNavigate();
  let username = localStorage.getItem("username");
  const { code } = useParams();
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    phonenum: "",
    Email: "",
    detail: "",
    status: "",
  });
  const [contact, setContact] = useState({ formData });

  const toast = useRef(null);

  let fetchData = async () => {
    const contact = await contact_model.getContactById({ contact_id: code });
    setContact(contact.data[0]);
  };

  const handleChange = (e, name) => {
    const val = (e.target && e.target.value) || "";
    let _contact = { ...contact };
    _contact[`${name}`] = val;
    _contact["update_by"] = username;
    setContact(_contact);
    
  };

  const showWarn = () => {
    toast.current.show({
      severity: "warn",
      summary: "Warning",
      detail: "โปรดกรอกข้อมูล",
      life: 3000,
    });
  };

 

  useEffect(() => {
    fetchData();
    
  }, []);
  const handleSubmit = async (e) => {
    const isValid = () => {
      return (
        contact.name &&
        contact.detail &&
        contact.email &&
        contact.phonenum &&
        contact.subject &&
        contact.status
      );
    };
    if (isValid()) {
      contact_model.updateContactById(contact).then((response) => {
        if (response.require) {
          toast.current.show({
            severity: "success",
            summary: "Successful",
            detail: "Successfully Update",
            life: 3000,
          });
          navigate("/contact/view");
        } else {
          toast.current.show({
            severity: "error",
            summary: "Error",
            detail: "Unable to Update",
            life: 3000,
          });
        }
      });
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
              <Grid
                container
                spacing={3}
                alignItems="flex-start"
                justifyContent="flex-end"
              >
                <Grid item xs={12} md={6}>
                  <label htmlFor="name">ชื่อ - นามสกุล</label>
                  <OutlinedInput
                    id="name"
                    name="name"
                    type="text"
                    value={contact.name || ""}
                    onChange={(e) => {
                      handleChange(e, "name");
                    }}
                    required
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <label htmlFor="subject">E-Mail</label>
                  <OutlinedInput
                    id="subject"
                    name="subject"
                    type="text"
                    value={contact.subject || ""}
                    onChange={(e) => {
                      handleChange(e, "subject");
                    }}
                    required
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <label htmlFor="phonenum">เบอร์โทรติดต่อ</label>
                  <OutlinedInput
                    id="phonenum"
                    name="phonenum"
                    type="text"
                    value={contact.phonenum || ""}
                    onChange={(e) => {
                      handleChange(e, "phonenum");
                    }}
                    required
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <label htmlFor="Email">ชื่อบริษัท | หน่วยงาน</label>
                  <OutlinedInput
                    id="email"
                    name="email"
                    type="text"
                    placeholder="example@gmail.com"
                    value={contact.email || ""}
                    onChange={(e) => {
                      handleChange(e, "email");
                    }}
                    required
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12} md={12}>
                  <label htmlFor="detail">ความต้องการ</label>
                  <OutlinedInput
                    id="detail"
                    name="detail"
                    type="text"
                    value={contact.detail || ""}
                    onChange={(e) => {
                      handleChange(e, "detail");
                    }}
                    required
                    fullWidth
                    multiline
                    rows={6}
                  />
                </Grid>
                
                <Grid item xs={12} md={4}>
                  <Box sx={{ minWidth: 1 }}>
                    <FormControl fullWidth>
                    <InputLabel id="status-label">สถานะ</InputLabel>
                      <Select
                        labelId="status-label"
                        id="status"
                        value={contact.status || ""}
                        label="Status"
                        onChange={(e) => {
                          handleChange(e, "status");
                        }}
                      >
                        {statusEnum.map((status) => (
                          <MenuItem key={status.id} value={status.id}>
                            {status.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Box>
                </Grid>
                <Grid item xs={12} md={2}></Grid>
                <Grid item xs={12} md={6}></Grid>
                <Grid item xs={12} md={3}>
                  <Button
                    component={Link}
                    to="/contact/view"
                    variant="contained"
                    fullWidth
                  >
                    ยกเลิก
                  </Button>
                  {/* )} */}
                </Grid>
                <Grid item xs={12} md={3}>
                  <Button
                    type="submit"
                    variant="contained"
                    severity="success"
                    fullWidth
                    onClick={handleSubmit}
                  >
                    อัพเดตข้อมูล
                  </Button>
                </Grid>
              </Grid>
              {/* </form> */}
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </div>
  );
};

export default Update;
