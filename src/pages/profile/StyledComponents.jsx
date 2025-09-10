import styled from "styled-components";
import shadows from "@mui/material/styles/shadows";
import { Card, Container } from "@mui/material";
import BackG from "../../assets/Bg1432.jpg";

export const StyledCard = styled(Card)`
  box-shadow: ${shadows[8]};
  padding: 60px;
  
`;
export const StyledContainer = styled(Container)`
  padding: 2rem 5rem 40px;
  background-color: white;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-image: linear-gradient(180deg,#CEE5FD,#FFF,#FFF,#FFF,#FFF,#CEE5FD);
`;
export const CustomCard = styled(Container)`
  background-image: url(${BackG});
  background-size: auto;
  padding: 2rem 2rem 3.4rem;
  background-position: center;
  animation: slideBackground 9s linear infinite alternate;
  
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

