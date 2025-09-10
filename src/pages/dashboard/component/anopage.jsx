import React from "react";
import "tailwindcss/tailwind.css";
import Security from "../../../assets/trash/image.png";
import Network from "../../../assets/trash/ax.png";
import Solar from "../../../assets/trash/Solar.png";
import Ego from "../../../assets/trash/Ego.png";
import Web from "../../../assets/trash/Web.png";
import Chat from "../../../assets/trash/Chat.png";
import "../../../../src/index.css";
import AOS from "aos";
import "aos/dist/aos.css";
import "./font.css";
import { Link } from "react-router-dom";

AOS.init({
  duration: 1000,
});

const products = [
  { img: Security, title: "ระบบรักษาความปลอดภัย" },
  { img: Network, title: "ระบบเครือข่าย" },
  { img: Solar, title: "ระบบโซลาเซลส์" },
  { img: Ego, title: "Maintenance Service" },
  { img: Web, title: "Web Application" },
  { img: Chat, title: "บริการให้คำปรึกษา", link: "/selectcontact" },
];
const service = () => {
  return (
    <div className="text-center gap-5 bg-white h-50rem">
      <div
        className=" text-blue-800 text-3xl font-semibold mb-5"
        data-aos="fade-left"
      >
        ผลิตภัณฑ์ของทางเรา
      </div>
      <div className="grid grid-cols-1 xs:grid-col-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 justify-items-center  gap-5 bg-white  ">
        {products.map((product, index) => (
          <Link
            key={index}
            to={product.link}
            className="flex flex-col items-center shadow-xl hover:shadow-2xl transition-shadow duration-500 bg-white mt-4 lg:w-110 sm:w-10 xxs:w-100 xs:w-125 xs:mb-10 h-60 md:w-83"
            data-aos="fade-up"
          >
            <img className="w-40 mt-8 " src={product.img} alt={product.title} />
            <div className="px-2 py-1 ">
              <p className="text-blue-800 font-medium  text-2xl mt-4">
                {product.title}{" "}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default service;
