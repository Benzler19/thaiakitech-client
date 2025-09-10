import React, { useEffect } from "react";
import {
  Container,
  Grid,
  Card,
} from "@mui/material";
import styled from "styled-components";
import BackG from "../../../assets/Bg1432.jpg";

// Custom CSS for animation
const CustomCard = styled(Card)`
  background-image: url(${BackG});
  background-size: auto;
  padding: 5rem 5rem;
  background-position: center;
  animation: slideBackground 7s linear infinite alternate;

  @keyframes slideBackground {
    from {
      background-position: center;
    }
    to {
      background-position: right 50%;
    }
  }
`;

const AnimationType = styled.h1`
  display: inline-block;
  white-space: nowrap;
  overflow: hidden;
  border-right: 0.1em solid transparent;
  font-size: clamp(3.5rem, 10vw, 4rem);
  font-weight: bold;

  @keyframes typewritering {
    from { width: 0; }
    to { width: 21ch; }
  }

  @keyframes blinkTextCursers {
    from { border-right-color: black; }
    to { border-right-color: transparent; }
  }

  &.animate {
    animation: typewritering 2s steps(44) 1s 1 normal both,
               blinkTextCursers 500ms steps(44) infinite normal;
  }
`;

const Service = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          observer.unobserve(entry.target);
        }
      });
    });

    const element = document.querySelector('.animation-type');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <Container sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginTop : "20px"
    }}>
      <Grid
        item
        xs={12}
        md={12}
        sm={12}
        style={{ marginBottom: "50px", textAlign: "left" }}
      >
        <div data-aos="fade-left">
          <AnimationType className="animation-type" style={{ color: "black", textAlign: "center" }}>
            ไท อคิเทค โปร &nbsp;
            <span style={{color : "#0099FF"}}>มือทำงาน มืออาชีพ</span>
          </AnimationType>
        </div>
      </Grid>
    </Container>
  );
};

export default Service;
