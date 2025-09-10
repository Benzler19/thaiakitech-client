import React, { useState } from "react";
import { AuthConsumer } from "../../role-access/authContext";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import TheBody from "./Body";
import TheNavigator from "./navigator";
import TheTopbar from "./Topbar";
const Login = React.lazy(() => import("../../pages/login"));

export default function TheLayout(props) {
  const [loggedIn, setLoggedIn] = useState(false);
  const handleOpenLogin = (item) => {
    setLoggedIn(item);
  };

  return (
    <AuthConsumer>
      {({ authenticated, user, _handleLogout }) =>
        authenticated ? (
          <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <CssBaseline />
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <div style={{ height: "" }}>
                <TheTopbar authenticated={authenticated} USER={user} Logout={_handleLogout} />
              <TheNavigator authenticated={authenticated} USER={user} Logout={_handleLogout} />
                {/* <TheAppBar authenticated={authenticated} USER={user} Logout={_handleLogout} /> */}
              </div>
              <Box component="main" style={{ height: "" }} sx={{ flex: 1, bgcolor: "#eaeff1" }}>
                <TheBody authenticated={authenticated} USER={user} />
              </Box>
            </Box>
          </Box>
        ) : loggedIn ? (
          <Login />
        ) : (
          <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <CssBaseline />
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <div style={{ height: "" }}>
                
                <TheTopbar authenticated={authenticated} USER={user} Logout={_handleLogout} handleOpenLogin={handleOpenLogin} />
                <TheNavigator authenticated={authenticated} USER={user} Logout={_handleLogout} handleOpenLogin={handleOpenLogin} />

                {/* <TheAppBar authenticated={authenticated} USER={user} Logout={_handleLogout} /> */}
              </div>
              <Box component="main" style={{ height: "" }} sx={{ flex: 1, bgcolor: "#eaeff1" }}>
                <TheBody authenticated={authenticated} USER={user} />
              </Box>
            </Box>
          </Box>
        )
      }
    </AuthConsumer>
  );
}
