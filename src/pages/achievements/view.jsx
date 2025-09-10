import React, { useState, useEffect, useRef } from "react";
import { Container } from "@mui/material";
import { Card } from "primereact/card";
import { Divider } from "primereact/divider";
import "primeicons/primeicons.css";
import ThaiAkitechPro from "../../assets/ThaiAkitechPro.png";
import {
  StyledCard,
  VisuallyHiddenInput,
  AlertContainer,
  primary,
} from "./css/Style";
import {
  Typography,
  FormLabel,
  Alert,
  Stack,
  Grid,
  OutlinedInput,
  Button,
} from "@mui/material";
import { Avatar } from "primereact/avatar";
import Achievements from "./achievements"
import Footer from '../../component/layout/footer';

const View = () => {
  return (
    <div>
        <Divider/>
        <Achievements/>
        <Divider/>
        <Footer/>
    </div>
  );
};

export default View;
