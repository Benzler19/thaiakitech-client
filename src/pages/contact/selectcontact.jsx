import React from "react";
import "../../../src/index.css";
import "./shadow.css";
import Footer from "../../component/layout/footer";
import Vid from "./component/video";
import { Link } from "react-router-dom";

const products = [
  { title: "ติดต่อฝ่ายขาย", link: "#" },
  { title: "ติดต่อเรา", link: "/contact" },
  { title: "Line Official", link: "https://lin.ee/hTrusGY" },
];

const Datacontact = () => {
  return (
    <div className="bg-white">
      <Vid />
      <div className="max-w-screen-xlg  mx-auto grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 justify-items-center p-8 px-8 gap-1 bg-white lg:h-100 sm:h-full xs:h-500">
        {products.map((product, index) => (
          <Link
            key={index}
            to={product.link}
            className="flex flex-col rounded-lg items-center hover:shadow-2xl overflow-hidden bg-white mb-4 w-56 h-32 shadow-right-bottom mt-22"
          >
            <div className="px-2 py-1">
              <p className="text-blue-700 text-3xl justify-center mt-12">
                {product.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default Datacontact;
