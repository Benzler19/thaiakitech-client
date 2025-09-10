import * as React from "react";
import { StyledCard } from "../../mycustomer/Style";
import pn1 from "../../../assets/partsner/PartnerAruba.jpg";
import pn2 from "../../../assets/partsner/PartnerItgreen.png";
import pn3 from "../../../assets/partsner/PartnerCisco.png";
import pn4 from "../../../assets/partsner/PartnerSis.png";
import pn5 from "../../../assets/partsner/PartnerUnv.png";
import pn6 from "../../../assets/partsner/PartnerIngram.jpg";
import pn7 from "../../../assets/partsner/PartnerSaintmed.png";
import pn8 from "../../../assets/partsner/PartnerZkteco.png";
import pn9 from "../../../assets/partsner/PartnerSamcom.png";
import pn10 from "../../../assets/partsner/PartnerZspace.png";
import pn11 from "../../../assets/partsner/PartnerYuwell.png";
import pn12 from "../../../assets/partsner/PartnerSkd.jpg";
import pn13 from "../../../assets/partsner/PartnerA.png";
import pn14 from "../../../assets/partsner/PartnerChor.jpg";
import pn15 from "../../../assets/partsner/PartnerDell.png";
import pn16 from "../../../assets/partsner/PartnerHp.png";
import pn17 from "../../../assets/partsner/PartnerTptp.png";
import pn18 from "../../../assets/partsner/PartnerAsus.jpg";
import pn19 from "../../../assets/partsner/PartnerRuijie.png";
import pn20 from "../../../assets/partsner/PartnerAdvice.png";
import pn21 from "../../../assets/partsner/PartnerGammaco.png";
import pn22 from "../../../assets/partsner/PartnerSangfor.png";
import pn23 from "../../../assets/partsner/PartnerTasaki.jpg";
import pn24 from "../../../assets/partsner/Partnervstecs.png";
import pn25 from "../../../assets/partsner/PartnerInterlink.png";
import pn26 from "../../../assets/partsner/PartnerLenovo.png";
import pn27 from "../../../assets/partsner/PartnerAis.jpg";
import pn28 from "../../../assets/partsner/PartnerTrue.png";
import pn29 from "../../../assets/partsner/Partner3bb.png";
import pn30 from "../../../assets/partsner/PartnerAwn.jpg";
import pn31 from "../../../assets/partsner/PartnerNt.jpg";
import "../components/Css/FeaturesX.css";
import AOS from "aos";
import "aos/dist/aos.css";

AOS.init({
  duration: 1000,
});

const Partner = () => {
  return (
    <div className="xs:justify-items-center bg-white p-20  grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2 xs:grid-cols-1 max-w-screen-xlg mx-auto">
      {[
        pn1,
        pn2,
        pn3,
        pn4,
        pn5,
        pn6,
        pn7,
        pn8,
        pn9,
        pn10,
        pn11,
        pn12,
        pn13,
        pn14,
        pn15,
        pn16,
        pn17,
        pn18,
        pn19,
        pn20,
        pn21,
        pn22,
        pn23,
        pn24,
        pn25,
        pn26,
        pn27,
        pn28,
        pn29,
        pn30,
        pn31,
      ].map((imageSrc, index) => (
        <div key={index} /*  data-aos="fade-up"  */>
          <StyledCard  className="shadow-right-bottom hover:shadow-2xl transition-shadow-3xl duration-500 justify-items-center md:h-35 xs:w-100 xs:h-70 xs:mb-10 sm:w-70 sm:h-50 lg:w-55">
            <img src={imageSrc} className="pl-5" />
          </StyledCard>
        </div>
      ))}
    </div>
  );
};

export default Partner;
