import styled from "styled-components";
import shadows from "@mui/material/styles/shadows";
import { Card } from 'primereact/card';

export const StyledCard = styled(Card)`
box-shadow: ${shadows[8]};
padding: 60px;

background-color: #fff;
position: relative;
box-shadow: 0 6px 24px 0 rgba(5, 34, 41, 0.28);
overflow: hidden;
margin-bottom: 20px;
transition: transform 0.3s ease-in-out;
&:hover {
  transform: translateY(-10px);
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
