import styled, { keyframes } from 'styled-components';
import shadows from "@mui/material/styles/shadows";
import { Card } from 'primereact/card';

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
display: flex;
justify-content: center;
align-items: center;
height: 8rem;
width: 15rem;
padding: 0; // Adjust padding if needed
background-color: #fff;

overflow: hidden;
margin-bottom: 50px;


img {
  max-width: 85%;
  max-height: 100%;
}
`;

// ... VisuallyHiddenInput, AlertContainer, primary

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
