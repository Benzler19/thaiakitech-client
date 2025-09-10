import * as React from 'react';
import Divider from '@mui/material/Divider';
import Features from './components/Features';
import Footer from '../../component/layout/footer';
import { StyledCard } from "../mycustomer/Style";
import AOS from "aos";
import "aos/dist/aos.css";
import Vid from "./components/video";

AOS.init({
  duration: 1000, // ตัวอย่างการกำหนดค่าความเร็วในการเล่น animation เป็น 1 วินาที (1000 milliseconds)
});


export default function LandingPage() {
  return (
      <div className="bg-white">
        <Vid className="bg-white max-w-screen-2xl mx-auto"/>
        <Features />
        <Divider />
        <Footer />
      </div>
  );
}