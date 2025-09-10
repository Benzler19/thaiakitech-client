import styled, { keyframes } from 'styled-components';
import shadows from "@mui/material/styles/shadows";
import { Card, Container } from '@mui/material';
import BackG from "../../assets/Bg1432.jpg";



export const StyledCard = styled(Card)`
  box-shadow: ${shadows[8]};
  background-color: #fff;
  position: relative;
  width: auto;
  box-shadow: 0 6px 24px 0 rgba(5, 34, 41, 0.28);
  overflow: hidden;
  margin-bottom: 20px;
  transition: transform 0.3s ease-in-out;
`;

export const CustomCard = styled(Card)`
  background-image: white;
  background-size: auto;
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

export const StyledContainer = styled(Container)`
  padding: 2rem 5rem 40px;
  background-color: white;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-image: linear-gradient(180deg, #fff, #cee5fd);
`;

export const CardContainer = styled.div`
  perspective: 1000px;
`;
export const RotatedCard = styled(StyledCard)`
  transform-style: preserve-3d;
  transform: rotateY(20deg) rotateX(10deg);
  backface-visibility: hidden;
  animation: floatAnimation 4s infinite ease-in-out;


  @keyframes floatAnimation {
    0% {
      transform: translateX(0);
    }
    50% {
      transform: translateX(-10px);
    }
    100% {
      transform: translateX(0);
    }
  }
`;

const animate = keyframes`
  0% {
    margin-top: 20vh;
  }
  50% {
    margin-top: 18vh;
  }
  100% {
    margin-top: 20vh;
  }
`;

export const Cardstyle = styled(Card)`
  width: 50rem;
  height: 20rem;
  margin-left: auto;
  margin-right: auto;
  margin-top: 20vh;
  margin-bottom: 50px;
  border-radius: 5px;
  cursor: pointer;
  box-shadow: 0 10px 40px 2px rgba(0, 0, 0, 0.4);
  background: #000;
  transform-origin: center center 0px;
  transition: all 0.5s ease-out;
  animation-name: ${animate};
  animation-duration: 3s;
  animation-iteration-count: infinite;
  transform: perspective(1000px) rotateX(35deg) rotateY(4deg) rotateZ(-30deg);
  z-index: 1;

  &:hover {
    animation: unset;
    margin-top: 18vh;
    transform: perspective(1000px) rotateX(0deg) rotateY(0deg) rotateZ(0deg);
  }
`;

export const Menu = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  max-width: 100%;
  height: 100%;
  color: #fff;
`;