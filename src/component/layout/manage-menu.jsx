import React, { useState } from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { Link } from "react-router-dom";

export default function ManageMenu() {
  const [auth, setAuth] = useState(true);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleChange = (event) => {
    setAuth(event.target.checked);
  };

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const item_menu = [
    {
      link: "/profile",
      text: "Authentication",
      //   Icon: PeopleIcon,
    },
    {
      link: "/profile",
      text: "Database",
      //   Icon: StorageIcon,
    },
    {
      link: "/profike",
      text: "Storage",
      //   Icon: PermMediaIcon,
    },
    {
      link: "/profile",
      text: "Hosting",
      //   Icon: PublicIcon,
    },
  ];
  return (
    <div>
      <Button id="basic-button" style={{ color: "white", fontSize: "18px" }} onClick={handleMenu}>
        จัดการ
      </Button>
      <Menu id="menu-appbar" anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        <MenuItem onClick={handleClose}>Profile</MenuItem>
        <MenuItem onClick={handleClose}>My account</MenuItem>
        {item_menu.map((item, index) => (
          <MenuItem key={index} onClick={handleClose}>
            <Link to={item.link} state={{ textDecoration: "none" }}>
              {item.text}
            </Link>
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}
