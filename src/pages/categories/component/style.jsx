import styled, { keyframes } from 'styled-components';
import shadows from "@mui/material/styles/shadows";
import { Card, Container } from "@mui/material";
import BackG from "../../../assets/Bg1432.jpg";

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

&:hover {

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border: 1px solid skyblue;
    animation: ${borderAnimation} 2s infinite linear;
  }

  &::after {
    content: '';
    position: absolute;
    top: 0px;
    left: 0px;
    right: 0px;
    bottom: 0px;
    border: 1px solid skyblue;
    animation: ${borderAnimation} 2s infinite linear;
    animation-delay: -1s;
  }
}

`;

export const StyledContainer = styled(Container)`
background-image: url(${BackG});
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

export const VisuallyHiddenInput = styled.input`
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  bottom: 0;
  left: 0;
  white-space: nowrap;
  width: 1px;
`;

export const AlertContainer = styled.div`
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
`;

export const primary = {
  dark: "darkblue",
  contrastText: "#fff",
};


export const CustomCard = styled.div`
  background-image: url(${BackG});
  background-size: cover;
  background-position: left;
  animation: slideBackground 7s linear infinite alternate;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;

  @keyframes slideBackground {
    from {
      background-position: left;
    }
    to {
      background-position: right 50%;
    }
  }
`;