import styled, { keyframes } from 'styled-components';
import shadows from "@mui/material/styles/shadows";
import { Card } from 'primereact/card';
import BackG from "../../../assets/Bg1432.jpg";


export const CustomCard = styled(Card)`
  background-image: white;
  background-size: cover;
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
 const borderAnimation = keyframes`
  0% {
    clip-path: inset(0 0 calc(100% - 5px) 0);
  }
  25% {
    clip-path: inset(0 calc(100% - 5px) 0 0);
  }
  50% {
    clip-path: inset(calc(100% - 5px) 0 0 0);
  }
  75% {
    clip-path: inset(0 0 0 calc(100% - 5px));
  }
  100% {
    clip-path: inset(0 0 calc(100% - 5px) 0);
  }
`;
export const StyledCard = styled(Card)`

  // &:hover {

  //   &::before {
  //     content: '';
  //     position: absolute;
  //     top: 0;
  //     left: 0;
  //     right: 0;
  //     bottom: 0;
  //     border: 1px solid skyblue;
  //     animation: ${borderAnimation} 2s infinite linear;
  //   }

  //   &::after {
  //     content: '';
  //     position: absolute;
  //     top: 0px;
  //     left: 0px;
  //     right: 0px;
  //     bottom: 0px;
  //     border: 2px solid skyblue;
  //     animation: ${borderAnimation} 2s infinite linear;
  //     animation-delay: -1s;
  //   }
  // }

`;