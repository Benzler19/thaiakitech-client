import React, { useState, useEffect, useRef } from "react";
import UpdateIcon from "@mui/icons-material/Update";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import "primeicons/primeicons.css";
import UploadFile from "../../component/custom_component/upload";
import { InputText } from "primereact/inputtext";
import Image_null from "../../assets/img_null.jpeg";
import "./Profile.css";
import { Image } from "primereact/image";
import {
  Typography,
  Container,
  Divider,
  Stack,
  Grid,
  Button,
  Avatar,
} from "@mui/material";
import "../../component/css/profile.css";
import Resizer from "react-image-file-resizer";
import ThaiAkitechPro from "../../assets/ThaiAkitechPro.png";
import { UserModel } from "../../models";
import "../../component/css/Alert.css";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  StyledCard,
  primary,
  StyledContainer,
  CustomCard,
} from "./StyledComponents";
import { Button as ButtonX } from "primereact/button";
import { Troubleshoot } from "@mui/icons-material";
import { Enumrole } from "../../component/custom_component/enum";

const user_model = new UserModel();
const MySwalInstance = withReactContent(Swal);
AOS.init({
  duration: 1000,
});
const ProfilePage = () => {
  const user = localStorage.getItem("user");
  const data_user = JSON.parse(user);
  const icon = <i className="pi pi-search"></i>;
  const [data, setData] = useState({});
  const [state, setState] = useState({
    first_name: "",
    last_name: "",
    username: "",
    email: "",
    avatar: "",
    city: "",
    postcode: "",
    phone: "",
    country: "",
    role_id: "",
    user_id: data_user.user_id,
    loading: true,
  });

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    let user_update = await user_model.getUserById({
      user_id: data_user.user_id,
    });
    let {
      first_name,
      username,
      email,
      last_name,
      city,
      avatar,
      postcode,
      role_id,
      phone,
      country,
    } = user_update.data[0] || {};
    setState({
      ...state,
      first_name,
      last_name,
      username,
      email,
      avatar,
      city,
      postcode,
      phone,
      role_id,
      country,
    });
    if (user_update.data && user_update.data.length > 0) {
      setData(user_update.data[0]);
    }
  };


  const _onSubmit = async () => {
    let value_data_img = {
      user_id: state.user_id,
      avatar: state.avatar,
      first_name: state.first_name,
      last_name: state.last_name,
      username: state.username,
      email: state.email,
      city: state.city,
      role_id: state.role_id,
      postcode: state.postcode,
      phone: state.phone,
      country: state.country,
    };
    if (_checkSubmit()) {
      Swal.fire({
        title: "คุณแน่ใจหรือไม่ ?",
        icon: "warning",
        showCancelButton: true,
      }).then(async ({ value }) => {
        if (value) {
          let res = await user_model.updateUserById(value_data_img);
          if (res.require) {
            Swal.fire({
              title: state.check_ins == 0 ? "อัพโหลด !" : "แก้ไขรายการแล้ว !",
              text: "",
              icon: "success",
              showConfirmButton: false,
              timer: 2000,
            }).then(() => {
              window.location.reload();
            });
          } else {
            setState({ ...state, loading: false });
            Swal.fire({
              title: "เกิดปัญหา",
              text: "ไม่สามารถเพิ่มข้อมูลได้",
              icon: "error",
            });
          }
        }
      });
    }
  };

  const _checkSubmit = () => {
    if (state.username === "" || state.username === undefined) {
      Swal.fire({
        title: "กรุณาระบุชื่อ",
        icon: "warning",
      });
      return false;
    }
    if (state.first_name === "" || state.first_name === undefined) {
      Swal.fire({
        title: "กรุณาระบุชื่อจริง",
        icon: "warning",
      });
      return false;
    }
    if (state.last_name === "" || state.last_name === undefined) {
      Swal.fire({
        title: "กรุณาระบุนามสกุล",
        icon: "warning",
      });
      return false;
    }
    if (state.email === "" || state.email === undefined) {
      Swal.fire({
        title: "กรุณาระบุอีเมล !!!",
        icon: "warning",
      });
      return false;
    } else {
      return true;
    }
  };

  const resizeFile = (event) =>
    new Promise((resolve) => {
      const file = event.target.files[0];
      Resizer.imageFileResizer(
        file,
        225,
        225,
        "JPEG",
        100,
        0,
        (uri) => {
          setState({
            ...state,
            avatar: uri,
          });
          resolve(uri);
        },
        "avatar"
      );
    });

  return (
    <div className="p-10"
    ><div className="max-w-screen-xlg mx-auto">
        <Grid container spacing={3} style={{ justifyContent: "flex-end" }}>
          <Grid
            item
            xs={12}
            sm={12}
            md={4}
            lg={4}
            xl={4}
            style={{ textAlign: "-webkit-center", textAlignLast: "center" }}
          >
            <div data-aos="fade-right">
              <StyledCard
                style={{
                  backgroundColor: "white",
                  textAlign: "-webkit-center",
                  height: "33.4rem",
                  Width: "33.7rem",
                  padding: "10px 50px",
                  textshadow: "0 0 black",
                  textAlignLast: "center",
                }}
              >
                <Avatar
                  src={state.avatar || Image_null}
                  alt="Image"
                  width="100"
                  style={{
                    marginTop: "20px",
                    width: "100px",
                    height: "100px",
                    justifyContent: "center",
                  }}
                />
                <Typography variant="h5" color="text.secondary">
                  {data.first_name} {data.last_name}
                </Typography>
                <Typography sx={{ mb: 1.5 }} color="text.secondary">
                  {data.username}
                </Typography>
                <UploadFile onChange={resizeFile} />
                <Stack direction="row" spacing={2} justifyContent="center">
                  <div
                    className="buttons"
                    onClick={_onSubmit}
                    style={{ height: "45px", width: "100%", marginTop: "40px" }}
                  >
                    <button className="button-32" role="button"><span className="text">Uploadfile</span></button>
                  </div>
                </Stack>
                <Divider />
                <img
                  src={ThaiAkitechPro}
                  style={{ width: "70px", marginTop: "50px" }}
                />
              </StyledCard>
            </div>
          </Grid>

          <Grid item xs={12} sm={12} md={8} lg={8} xl={8}>
            <div data-aos="fade-left">
              <StyledCard
                style={{
                  backgroundColor: "white",
                  height: "auto",
                  padding: "20px",
                  maxWidth: "100%",
                }}
              >
                <Typography
                  gutterBottom
                  variant="h5"
                  component="div"
                  color={"dodgerblue"}
                >
                  Personal Details
                </Typography>
                <Grid container item spacing={3}>
                  <Grid item xs={12} md={6} xl={6} sm={6}>
                    <label htmlFor="Name">ชื่อจริง</label>
                    <InputText
                      id="Name"
                      className="h-12 w-full border-2 border-gray-300 p-2"
                      placeholder={state.first_name}
                      value={state.first_name || ''}
                      onChange={(e) =>
                        setState({ ...state, first_name: e.target.value })
                      }
                    />
                  </Grid>
                  <Grid item xs={12} md={6} xl={6} sm={6}>
                    <label htmlFor="Name">นามสกุล</label>
                    <InputText
                      id="Name"
                      className="h-12 w-full border-2 border-gray-300 p-2"
                      placeholder={state.last_name}
                      value={state.last_name || ''}
                      onChange={(e) =>
                        setState({ ...state, last_name: e.target.value })
                      }
                    />
                  </Grid>
                </Grid>
                <Grid container item spacing={3}>
                  <Grid item xs={12} md={6} xl={6} sm={6}>
                    <label htmlFor="Name" className="mt-3">user</label>
                    <InputText
                      id="user"
                      className="pointer-events-none h-12 w-full border-2 border-gray-300 p-2 mt-3"
                      placeholder={state.username}
                      value={state.username || ''}
                      onChange={(e) =>
                        setState({ ...state, username: e.target.value })
                      }
                    />
                  </Grid>
                  <Grid item xs={12} md={6} xl={6} sm={6}>
                    <label htmlFor="Name">email</label>
                    <InputText
                      id="email"
                      className="h-12 w-full border-2 border-gray-300 p-2 mt-3"
                      placeholder={state.email}
                      value={state.email || ''}
                      onChange={(e) =>
                        setState({ ...state, email: e.target.value })
                      }
                    />
                  </Grid>
                </Grid>
                <Grid container item spacing={2}>
                  <Grid item xs={12} md={6} xl={6} sm={6}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={1}
                    ></Stack>
                  </Grid>
                  <Grid item xs={12} md={12}>
                    <Typography
                      gutterBottom
                      variant="h5"
                      component="div"
                      color={"dodgerblue"}
                    >
                      Main
                    </Typography>
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={6} xl={6} sm={6}>
                        <div >
                          <div>
                            <label htmlFor="role_id" className="block mb-1">แผนก</label>
                            <div
                              id="role_id"
                              className="h-12 w-full border-2 border-gray-300 p-2"
                            >
                              {(() => {
                                const role = Enumrole.find(r => r.id === state.role_id);
                                const roleName = role ? role.name : "";
                                return roleName.length > 20 ? roleName.substring(0, 20) + "..." : roleName;
                              })()}
                            </div>
                          </div>
                          <datalist id="roleOptions">
                            {Enumrole.map((role_id) => (
                              <option key={role_id.id} value={role_id.name || ''}>
                                {/* แสดงชื่อของแต่ละตัวเลือก */}
                              </option>
                            ))}
                          </datalist>

                        </div>
                      </Grid>
                      <Grid item xs={12} md={6} xl={6} sm={6}>
                        <label htmlFor="Name">เมือง</label>
                        <InputText
                          id="Name"
                          className="h-12 w-full border-2 border-gray-300 p-2"
                          placeholder={state.city}
                          value={state.city || ''}
                          onChange={(e) =>
                            setState({ ...state, city: e.target.value })
                          }
                        />
                      </Grid>
                    </Grid>
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={6} xl={6} sm={6}>
                        <label htmlFor="Name">เบอร์โทรศํพท์</label>
                        <InputText
                          id="Phone"
                          className="h-12 w-full border-2 border-gray-300 p-2 mt-3"
                          placeholder={state.phone}
                          value={state.phone || ''}
                          onChange={(e) =>
                            setState({ ...state, phone: e.target.value })
                          }
                        />
                      </Grid>
                      <Grid item xs={12} md={6} xl={6} sm={6}>
                        <label htmlFor="Name">บริษัท</label>
                        <InputText
                          id="Name"
                          className="h-12 w-full border-2 border-gray-300 p-2 mt-3"
                          placeholder={state.postcode}
                          value={state.postcode || ''}
                          onChange={(e) =>
                            setState({ ...state, postcode: e.target.value })
                          }
                        />
                      </Grid>
                    </Grid>
                    <Stack
                      direction="row"
                      spacing={2}
                      style={{ marginTop: "2rem", float: "right" }}
                    >
                      <ButtonX
                        label=" บันทึก"
                        className="pi pi-save h-10 w-20 text-white bg-blue-900 hover:bg-blue-600 hover:shadow-6"
                        onClick={() => {
                          _onSubmit();
                        }}
                      />
                    </Stack>
                  </Grid>
                </Grid>
              </StyledCard>
            </div>
          </Grid>
        </Grid>
      </div>
    </div>
  );
};

export default ProfilePage;
