import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import {
  Typography,
  Box,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Stack,
  Button,
  Drawer,
  Avatar,
  Menu,
  MenuItem,
  useMediaQuery,
  ThemeProvider,
  createTheme,
  Collapse,
} from "@mui/material";
import ThaiAkitechPro from "../../assets/ThaiAkitechPro.png";
import ThaiAkitechPro2 from "../../assets/ThaiAkitechPro2.png";
import "../css/underlinemenu.css";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import UserModel from "../../models/master-data/user.model";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import Pasa from "../../assets/Icon/pasa.png";
import AppBar from "@mui/material/AppBar";
import Line from "../../assets/line222.png";
import Face from "../../assets/face.png";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import {
  FaHome,
  FaCamera,
  FaBroadcastTower,
  FaCode,
  FaCogs,
  FaClinicMedical,
  FaUserFriends,
  FaShoppingCart,
} from "react-icons/fa";
import { CgWorkAlt } from "react-icons/cg";
import { useNavigate } from "react-router-dom";

const drawerWidth = 300;
const user_model = new UserModel();

const Login = (props) => {
  return (
    <>
      {props.authenticated ? (
        <Button label="Logout" variant="contained" onClick={props.Logout}>
          LOGOUT
        </Button>
      ) : (
        <Link
          to="/"
          state={{ some: "value" }}
          onClick={() => props.handleOpenLogin(true)}
        >
          <LoginIcon
            aria-label="account"
            size="large"
            sx={{ color: "#003366", marginTop: 1.5 }}
          >
            <AccountBoxIcon sx={{ fontSize: 30 }} />
          </LoginIcon>
        </Link>
      )}
    </>
  );
};

const navItems = [
  { name: "หน้าหลัก", link: "/", icon: <FaHome /> },
  {
    name: "ผลิตภัณฑ์ทั้งหมด",
    link: "/datacontact",
    icon: <CgWorkAlt />,
    subItems: [
      {
        name: "อุปกรณ์ระบบกล้องวงจรปิด",
        link: "/product/1",
        icon: <FaCamera />,
      },
      {
        name: "อุปกรณ์ระบบกระจายสัญญาณ",
        link: "/product/2",
        icon: <FaBroadcastTower />,
      },
      { name: "พัฒนาซอฟต์แวร์", link: "/product/3", icon: <FaCode /> },
      { name: "อุปกรณ์ IOT", link: "/product/4", icon: <FaCogs /> },
      {
        name: "อุปกรณ์ Smart OPD",
        link: "/product/5",
        icon: <FaClinicMedical />,
      },
    ],
  },
  {
    name: "โซลูชั่นส์",
    icon: <FaCogs />,
    subItems: [
      { name: "บ้าน", link: "/service1", icon: <FaHome /> },
      { name: "สำนักงาน", link: "/service2", icon: <FaHome /> },
      { name: "โรงงาน", link: "/service2", icon: <FaHome /> },
    ],
  },
  { name: "พันธมิตร", link: "/partner", icon: <FaUserFriends /> },
  { name: "เกี่ยวกับเรา", link: "/about", icon: <FaUserFriends /> },
  { name: "การสั่งซื้อ", link: "/partner", icon: <FaShoppingCart /> },
];
const navItems2 = [{ name: "ติดต่อเรา", link: "/contact" }];

const startContent = (
  <div>
    <Link to="/" state={{ some: "value" }}>
      <img alt="logo" src={ThaiAkitechPro2} height="60px" />
    </Link>
  </div>
);

function TheNavigator(props) {
  const [data, setData] = useState({});
  const [state, setState] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSubMenus, setOpenSubMenus] = useState({});
  const navigate = useNavigate();
  const theme = createTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const isTablet = useMediaQuery(theme.breakpoints.down("sm"));

  let username = localStorage.getItem("username");

  const scrollToId = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -50;
      const y = element.offsetTop + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const fetchUserData = async () => {
    const user = localStorage.getItem("user");
    if (user) {
      const data_user = JSON.parse(user);
      let user_update = await user_model.getUserById({
        user_id: data_user.user_id,
      });

      if (user_update.data && user_update.data.length > 0) {
        const { first_name, last_name, username, email, avatar } =
          user_update.data[0];
        setState({
          first_name,
          last_name,
          username,
          email,
          avatar,
        });
        setData(user_update.data[0]);
      }
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  const handleLogoutClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleLogout = () => {
    props.Logout();
    setAnchorEl(null);
  };

  const handleProfileClick = () => {
    setAnchorEl(null);
    navigate("/profile");
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const handleSubMenuToggle = (itemName) => {
    setOpenSubMenus((prevState) => ({
      ...prevState,
      [itemName]: !prevState[itemName],
    }));
  };

  const drawer = (
    <Box sx={{ textAlign: "center" }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src={ThaiAkitechPro}
            itemType="MENU"
            style={{
              width: "60px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          />
        </div>
      </Typography>
      <Divider align="center"></Divider>
      <List>
        {navItems.map((item) =>
          item.subItems ? (
            <div key={item.name}>
              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => handleSubMenuToggle(item.name)}
                  sx={{ textAlign: "center", textAlignLast: "center" }}
                >
                  {item.icon}
                  <ListItemText primary={item.name} sx={{ ml: 2 }} />
                  {openSubMenus[item.name] ? <ExpandLess /> : <ExpandMore />}
                </ListItemButton>
              </ListItem>
              <Collapse
                in={openSubMenus[item.name]}
                timeout="auto"
                unmountOnExit
              >
                <List
                  component="div"
                  disablePadding
                  style={{ textAlignLast: "center" }}
                >
                  {item.subItems.map((subItem) => (
                    <ListItemButton
                      key={subItem.name}
                      component={Link}
                      to={subItem.link}
                      onClick={() => {
                        handleDrawerToggle();
                        scrollToId(subItem.id);
                      }}
                      sx={{ pl: 4 }}
                    >
                      {subItem.icon}
                      <ListItemText primary={subItem.name} sx={{ ml: 2 }} />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            </div>
          ) : (
            <ListItem key={item.name} disablePadding>
              <ListItemButton
                component={Link}
                to={item.link}
                onClick={() => {
                  handleDrawerToggle(); // Close drawer after clicking item
                  scrollToId(item.id); // Scroll if necessary
                }}
                sx={{ textAlign: "center" }}
              >
                {item.icon}
                <ListItemText primary={item.name} sx={{ ml: 2 }} />
              </ListItemButton>
            </ListItem>
          )
        )}
      </List>
    </Box>
  );

  return (
    <div>
      <div className={"custom-nav card"}>
        {isDesktop ? (
          <Box
            sx={{
              fontFamily: "fantasy",
              width: "100%",
              height: "60px",
              display: "flex",
              justifyContent: "space-between",
              position: "relative",
              borderTop: "1px solid",
              borderColor: "#BEBEBE",
            }}
          >
            <div
              direction="row"
              spacing={2}
              sx={{ display: "flex", alignItems: "center" }}
            >
              <nav role="navigation" className="primary-navigation">
                <ul>
                  <li>
                    <a>
                      <Link to="/datacontact">ผลิตภัณฑ์ทั้งหมด</Link>
                    </a>
                    <ul className="dropdown">
                      <li>
                        <Link to="/product/1">อุปกรณ์ระบบกล้องวงจรปิด</Link>
                      </li>
                      <li>
                        <Link to="/product/2">อุปกรณ์ระบบกระจายสัญญาณ</Link>
                      </li>
                      <li>
                        <Link to="/product/3">พัฒนาซอร์ฟแวร์</Link>
                      </li>
                      <li>
                        <Link to="/product/4">อุปกรณ์ IOT</Link>
                      </li>
                      <li>
                        <Link to="/product/5">อุปกรณ์ Smart OPD</Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <a>
                      {" "}
                      <Link to="#">โซลูชั่นส์</Link>
                    </a>
                    <ul>
                      <li>
                        <a>
                          {" "}
                          <Link to="#">บ้าน</Link>
                        </a>
                      </li>
                      <li>
                        <a>
                          {" "}
                          <Link to="#">สำนักงาน</Link>
                        </a>
                      </li>
                      <li>
                        <a>
                          {" "}
                          <Link to="#">โรงงาน</Link>
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <a>
                      <Link to="/partner">พันธมิตร</Link>
                    </a>
                  </li>
                  <li>
                    <a>
                      {" "}
                      <Link to="/about">เกี่ยวกับเรา</Link>
                    </a>
                  </li>
                  <li>
                    <a>
                      {" "}
                      <Link to="/selectcontact">การสั่งซื้อ</Link>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>

            <Stack
              direction="row"
              spacing={3}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div>
                <a href="https://www.facebook.com/thaiakitechpro">
                  <img src={Face} alt="Facebook" style={{ height: "40px" }} />
                </a>
              </div>
              <div>
                <a href="https://lin.ee/hTrusGY">
                  <img src={Line} alt="Line" style={{ height: "40px" }} />
                </a>
              </div>
              <nav
                role="navigation"
                className="primary-navigation"
                style={{ marginBottom: "20px" }}
              >
                <ul>
                  <li>
                    <a>
                      {" "}
                      <Link to="/contact">ติดต่อเรา</Link>
                    </a>
                  </li>
                </ul>
              </nav>
            </Stack>
          </Box>
        ) : null}
      </div>
      <div
        className={`show-appbar ${isMobile ? "" : "hidden"}`}
        style={{
          justifyContent: "space-between",
          alignItems: "center",
          display: "flex",
        }}
      >
        <IconButton
          aria-label="open drawer"
          edge="start"
          onClick={handleDrawerToggle}
          className="show-appbar sm:block md:hidden"
          style={{ color: "#000=", paddingLeft: "1.5rem" }}
        >
          <MenuIcon />
        </IconButton>
        {isTablet ? (
          <div
            style={{ flexGrow: 1, display: "flex", justifyContent: "center" }}
          >
            <img
              src={ThaiAkitechPro}
              alt="ThaiAkitechPro"
              style={{
                width: "50px",
                height: "auto",
                margin: "auto",
                display: "block",
              }}
            />
          </div>
        ) : null}

        <Drawer
          variant={isMobile ? "temporary" : "persistent"}
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { sm: "block", md: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
        {isTablet ? (
          <div>
            {props.authenticated ? (
              <div>
                <IconButton
                  onClick={handleLogoutClick}
                  sx={{ color: "#003366" }}
                >
                  <Avatar
                    alt="profile"
                    src={state.avatar}
                    sx={{ width: 40, height: 40 }}
                  />
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                >
                  <MenuItem onClick={handleProfileClick}>
                    <div className="pi pi-user" /> โปรไฟล์ของฉัน
                  </MenuItem>
                  <MenuItem onClick={handleLogout}>
                    <LogoutIcon className="pi pi-sign-out" /> ออกจากระบบ
                  </MenuItem>
                </Menu>
              </div>
            ) : (
              <Link
                to="/"
                state={{ some: "value" }}
                onClick={() => props.handleOpenLogin(true)}
              >
                <LoginIcon
                  aria-label="account"
                  size="large"
                  sx={{ color: "#003366", marginTop: 1.5 }}
                >
                  <AccountBoxIcon sx={{ fontSize: 30 }} />
                </LoginIcon>
              </Link>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default TheNavigator;
