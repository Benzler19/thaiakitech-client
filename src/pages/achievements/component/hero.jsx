import * as React from "react";
import { alpha } from "@mui/material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import big1 from "../../../assets/Carousel/work/bigdata/big1.jpg";
import big2 from "../../../assets/Carousel/work/bigdata/big2.jpg";
import big3 from "../../../assets/Carousel/work/bigdata/big3.jpg";
import big4 from "../../../assets/Carousel/work/bigdata/big4.jpg";
import big5 from "../../../assets/Carousel/work/bigdata/big5.jpg";
import big6 from "../../../assets/Carousel/work/bigdata/big6.jpg";
import big8 from "../../../assets/Carousel/work/bigdata/big8.jpg";
import big9 from "../../../assets/Carousel/work/bigdata/big9.jpg";

const items3 = [
    { src: big1, alt: "First slide" },
    { src: big2, alt: "Second slide" },
    { src: big3, alt: "Third slide" },
    { src: big4, alt: "fourth slide" },
    { src: big5, alt: "fifth slide" },
    { src: big6, alt: "sixth slide" },
    { src: big8, alt: "seventh slide" },
    { src: big9, alt: "eighth slide" },
];

const itemTemplate2 = (item) => {
    return (
      <div className="carousel-item">
        <img src={item.src} alt={item.alt} style={{ width: "100%" }} />
      </div>
    );
};

export default function HeroComponent() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        height: "100%",
      }}
    >
      <Typography
        variant="h1"
        sx={{
          marginTop: "100px",
          justifyContent: "center",
          display: "flex",
        }}
        id="partner"
      >
        Partners
      </Typography>
      <Typography
        variant="h3"
        sx={{
          justifyContent: "center",
          display: "flex",
          color: "#003399",
          fontSize: "25px",
        }}
      >
        พาร์ทเนอร์ของเรา
      </Typography>
      <Carousel
        value={items3}
        itemTemplate={itemTemplate2}
        style={{ width: "100%", justifyContent: "center", display: "flex" }}
        circular={true}
        autoplayInterval={3000}
        numVisible={3}
      />
    </Box>
  );
}
