import React, { useState, useEffect, useCallback } from "react";
import ThaiAkitechPro from "../../assets/ThaiAkitechPro.png";
import "../css/Topbar.css";
import { Link } from "react-router-dom";
import Stack from "@mui/material/Stack";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import IconButton from "@mui/material/IconButton";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import SearchIcon from "@mui/icons-material/Search";
import UserModel from "../../models/master-data/user.model";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest';
import { Badge } from "primereact/badge";
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import { classNames } from "primereact/utils";
import PersonIcon from "@mui/icons-material/Person";
import {
  useMediaQuery,
  ThemeProvider,
  createTheme,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  Avatar,
  Typography,
} from "@mui/material";
import { Toolbar } from "primereact";
import TheNavigator from "./navigator";
import ThaiAkitechPro2 from "../../assets/ThaiAkitechPro3.png";
import { Enumrole } from "../../component/custom_component/enum";
import { useNavigate } from 'react-router-dom';


const user_model = new UserModel();

export default function TheTopbar(props) {
  const [data, setData] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);
  const [state, setState] = useState({
    avatar: "",
  });

  const fetchUserData = useCallback(async () => {
    const user = localStorage.getItem("user");
    if (user) {
      const data_user = JSON.parse(user);
      let user_update = await user_model.getUserById({
        user_id: data_user.user_id,
      });

      if (user_update.data && user_update.data.length > 0) {
        const { first_name, last_name, username, email, avatar, role_id } =
          user_update.data[0];
        setState((prevState) => ({
          ...prevState,
          first_name,
          last_name,
          username,
          role_id,
          email,
          avatar,
        }));
        setData(user_update.data[0]);
      }
    }
  }, []);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  const theme = createTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isDesktop = useMediaQuery(theme.breakpoints.up("sm"));

  const startContent = (
    <div>
      <Link to="/" state={{ some: "value" }}>
        <img alt="logo" src={ThaiAkitechPro2} style={{ height: "80px" }} />
      </Link>
    </div>
  );
  const navigate = useNavigate();

  const handleLogoutClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleLogout = () => {
    props.Logout();
    setAnchorEl(null);
  };

  const handleProfileClick = () => {
    setAnchorEl(null);
    navigate('/profile');
  };
  const handlechangeproduct = () => {
    setAnchorEl(null);
    navigate('/viewcategories');
  };
  const handlechangeuser = () => {
    setAnchorEl(null);
    navigate('/admin');
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const endContent = (
    <div>
      <Stack
        spacing={2}
        direction="row"
        sx={{ display: "flex", alignItems: "center" }}
      >
        <Typography color="text.secondary">
          {state.first_name} {state.last_name}
        </Typography>
        {props.authenticated ? (
          <div>
            <IconButton onClick={handleLogoutClick} sx={{ color: "#003366" }}>
              <Avatar alt="profile" src={state.avatar} sx={{ height: 40 }} />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem onClick={handleProfileClick}>
                <PersonOutlineIcon fontSize="small" /> &nbsp;โปรไฟล์ของฉัน
              </MenuItem>
              <MenuItem onClick={handlechangeproduct}>
                <SettingsSuggestIcon fontSize="small" /> &nbsp;จัดการผลิตภัณฑ์
              </MenuItem>

              {Enumrole.find(role => role.id === state.role_id)?.id === "1" && (
                <MenuItem onClick={handlechangeuser}>
                  <GroupAddIcon fontSize="small" /> &nbsp;จัดการuser
                </MenuItem>
              )}
              <MenuItem onClick={handleLogout}>
                <LogoutIcon fontSize="small" /> &nbsp;ออกจากระบบ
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
      </Stack>
    </div>
  );

  return (
    <div className="card">
      {isDesktop ? (
        <Toolbar
          start={startContent}
          end={endContent}
          style={{
            paddingTop: ".0px",
            paddingBottom: ".0rem",
          }}
        />
      ) : null}
    </div>
  );
}

// Ensure the ThemeProvider wraps your app or component tree
export function App() { 
  return (
    <ThemeProvider theme={theme}>
      <TheTopbar />
    </ThemeProvider>
  );
}
