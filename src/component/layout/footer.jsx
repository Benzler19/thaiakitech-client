import React from "react";
import "../css/Footer.scss";
import {
  Facebook,
  Mail,
  PhoneCall,
  Send,
  Share2,
  Settings,
  Map,
} from "react-feather";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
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
import ThaiAkitechPro2 from "../../assets/ThaiAkitechPro3.png";
import { BsFillTelephoneInboundFill } from "react-icons/bs";

AOS.init({
  duration: 1000,
});

const navItems = [
  { name: "เกี่ยวกับเรา", link: "/about" },
  { name: "พัธมิตร", link: "/partner" },
  { name: "ผลิตภัณธฑ์", link: "/datacontact" },
  { name: "ติดต่อเรา", link: "/contact" },
];

const addressItem = [
  {
    name: "714/76 หมู่ที่ 10 ตำบล สุรนารี อำเภอ เมือง",
    link: "https://www.google.com/maps/dir/?api=1&destination=บริษัท+ไท+อคิเทค+โปร+จำกัด",
  },
  {
    name: "จังหวัด นครรราชสีมา",
    link: "https://www.google.com/maps/dir/?api=1&destination=บริษัท+ไท+อคิเทค+โปร+จำกัด",
  },
  {
    name: "0905563000453",
    link: "https://www.google.com/maps/dir/?api=1&destination=บริษัท+ไท+อคิเทค+โปร+จำกัด",
  },
];

const Footer = () => {
  return (
    <footer
      className="footer xs:h-190 lg:h-86 md:h-84 sm:h-120"
      style={{ padding: "65px 2rem" }}
      data-aos="fade-up"
    >
      <div className="footer__columns grid lg:grid-cols-3 xlg:grid-cols-4 md:grid-cols-4 sm:grid-cols-2 xs:grid-cols-1 xs:text-left md:justify-items-center ">
        <div className="footer__col">
          <h3 className="footer__col-title text-left">
            <div>
              <Link to="/" state={{ some: "value" }}>
                <img
                  alt="logo"
                  src={ThaiAkitechPro2}
                  className="brightness-100"
                  style={{
                    height: "60px",
                  }}
                />
              </Link>
            </div>
          </h3>
          <div className="flex justify-start">
            <Map /> <span className="ml-3 mb-3 text-2xl">ที่อยู่ติดต่อ</span>
          </div>
          <nav className="footer__nav">
            <ul className="footer__nav-list">
              {/* Map through navItems array */}
              {addressItem.map((item, index) => (
                <li key={index} className="footer__nav-item ">
                  <Link to={item.link} className="footer__nav-link">
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer__col">
          <h3 className="footer__col-title">
            <Settings className="pi-spin" /> <span>Inside Thaiakitech</span>
          </h3>
          <nav className="footer__nav">
            <ul className="footer__nav-list">
              {navItems.map((item, index) => (
                <li key={index} className="footer__nav-item ">
                  <Link to={item.link} className="footer__nav-link">
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer__col">
          <h3 className="footer__col-title">
            <CgWorkAlt className="" /> <span>ผลิตภัณฑ์ทั้งหมด</span>
          </h3>
          <nav className="footer__nav">
            <ul className="footer__nav-list">
              <li className="footer__nav-item">
                <a className="footer__nav-link">
                  <FaCamera />{" "}
                  <span>
                    <Link to="/product/1">อุปกรณ์ระบบกล้องวงจรปิด</Link>
                  </span>
                </a>
              </li>
              <li className="footer__nav-item">
                <a className="footer__nav-link">
                  <FaBroadcastTower />{" "}
                  <span>
                    <Link to="/product/2">ระบบกระจายสัญญาณ</Link>
                  </span>
                </a>
              </li>
              <li className="footer__nav-item">
                <a className="footer__nav-link">
                  <FaCode />{" "}
                  <span>
                    <Link to="/product/3">พํฒนาซอฟต์แวร์</Link>
                  </span>
                </a>
              </li>
              <li className="footer__nav-item">
                <a className="footer__nav-link">
                  <FaCogs />{" "}
                  <span>
                    <Link to="/product/4">อุปกรณ์ IOT</Link>
                  </span>
                </a>
              </li>
              <li className="footer__nav-item">
                <a className="footer__nav-link">
                  <FaClinicMedical />{" "}
                  <span>
                    <Link to="/product/5"> อุปกรณ์ Smart OPD</Link>
                  </span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="footer__col">
          <h3 className="footer__col-title">
            <Send /> <span>Contact</span>
          </h3>
          <nav className="footer__nav">
            <ul className="footer__nav-list">
              <li className="footer__nav-item">
                <a href="tel:044210299" className="footer__nav-link">
                  <PhoneCall /> <span>044 210 299</span>
                </a>
              </li>
              <li className="footer__nav-item">
                <a
                  href="https://www.facebook.com/thaiakitechpro"
                  className="footer__nav-link"
                >
                  <Facebook /> <span>Thai Akitech Pro</span>
                </a>
              </li>
              <li className="footer__nav-item">
                <a
                  href="mailto:thaiakitech@gmail.com"
                  className="footer__nav-link"
                >
                  <Mail /> <span>thaiakitech@gmail.com</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <div className="footer__copyrights " style={{ color: "gray" }}>
        <p className="justify-center">
          @2024 - Thai Akitech Pro co.Ltd | All rights Reserved
          <a target="_blank" rel="noopener noreferrer"></a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
