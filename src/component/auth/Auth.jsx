import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
// import jwt from "jsonwebtoken";
// import jwt_decode from "jwt-decode";
import { jwtDecode } from "jwt-decode";
import { AuthProvider } from "../../role-access/authContext";
import Authoring from "./Authoring";
import { UserModel } from "../../models";
// import { token } from "../../config/access-token"
import '../../component/css/Alert.css'


const user_model = new UserModel();
const Auth = (props) => {
  const [state, setState] = useState({
    authcertifying: true,
    authenticated: false,
    permissions: [],
    user: {},
  });
  useEffect(() => {
    _initiateAuthentication();
  }, []);

  const _checkLogin = async ({ username, password }) => {
    const res_login = await user_model.Login({ username, password });
    if (res_login.require === false) {
      setState({
        ...state,
        authcertifying: false,
      });
      Swal.fire({
        title: "เกิดข้อผิดพลาด !",
        text: "โปรดตรวจสอบชื่อผู้ใช้และรหัสผ่านของคุณ",
        icon: "error",
      });
    } else if (res_login.data.length === 0) {
      setState({
        ...state,
        authcertifying: false,
      });
      Swal.fire({
        title: "ไม่สามารถล็อคอินได้ !",
        text: "โปรดตรวจสอบชื่อผู้ใช้และรหัสผ่านของคุณ",
        icon: "warning",
      });
    } else {
      try {
        localStorage.setItem("x-access-token", res_login.x_access_token);
        // localStorage.setItem("p", jwt.sign({ p: password }, "3e0eebe92b82734300cbe8aef6741501"));
        localStorage.setItem("username", username);
        localStorage.setItem("password", res_login.pass);
        localStorage.setItem("user-token", res_login.pass);
        localStorage.setItem("user", JSON.stringify(res_login.data[0]));

        // const { permissions } = jwtDecode(res_login.permissions_token);

        setState({
          ...state,
          authcertifying: false,
          authenticated: true,
          // permissions: permissions ? permissions : [],
          user: res_login.data[0],
        });
      } catch (e) {
        setState({
          ...state,
          authcertifying: false,
        });
        console.log("_checkLogin ", e);
      }
    }
  };

  const _initiateAuthentication = () => {
    try {
      const serialized = localStorage.getItem("session-user");
      const setUser = localStorage.getItem("user-token");
      const username = localStorage.getItem("username");
      const c_pass = localStorage.getItem("password");
      const { password } = jwtDecode(c_pass);

      if (username && password) {
        _checkLogin({ username, password });
      } else {
        setState({
          ...state,
          authcertifying: false,
        });
      }
    } catch (e) {
      setState({
        ...state,
        authcertifying: false,
      });
      localStorage.clear();
    }
  };

  const _handleLogin = (data) => {
    if (!state.authcertifying) {
      // setState({
      //   ...state,
      //   authcertifying: true,
      // });
      _checkLogin(data);
    }
  };

  const _handleLogout = () => {
    try {
      window.location.href = "/";
      localStorage.clear();
      // window.location.reload();
    } catch (e) {
      console.log("_handleLogout ", e);
    }
  };

  return (
    <AuthProvider
      value={{
        ...state,
        _handleLogin: _handleLogin,
        _handleLogout: _handleLogout,
        _initiateAuthentication: _initiateAuthentication,
      }}
    >
      {state.authcertifying ? <Authoring /> : props.children}
    </AuthProvider>
  );
};

export default Auth;
