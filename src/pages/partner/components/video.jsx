import * as React from "react";
import Box from "@mui/joy/Box";
import Card from "@mui/joy/Card";
import CardCover from "@mui/joy/CardCover";
import CardContent from "@mui/joy/CardContent";
import Typography from "@mui/joy/Typography";
import sea from "../../../assets/partner.mp4";
import { Stack } from "@mui/material";

export default function MediaCover() {
  return (
    <Box
      component="ul"
      sx={{ display: "flex", gap: 2, flexWrap: "wrap", p: 0, m: 0 }}
    >
      <Card
        component="li"
        sx={{ minWidth: 300, flexGrow: 1, height: "350px", borderRadius: 0 }}
      >
        <CardCover sx={{ height: "100%" }}>
          <video
            autoPlay
            loop
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          >
            <source src={sea} type="video/mp4" />
          </video>
        </CardCover>
        <CardContent
          sx={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "flex-end",
            height: "100%",
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            bgcolor: "rgba(0, 0, 0, 0.5)", // ทำให้พื้นหลังสีดำโปร่งใส
            padding: 2,
          }}
        >
          <Typography
            level="body-lg"
            fontWeight="lg"
            textColor="#fff"
            sx={{
              fontSize: { xs: "1.5rem", sm: "2.5rem", md: "2.5rem" },
              fontWeight: "lighter",
              textAlign: "left", // Center align text
              px: 2, // Add padding for better spacing
            }}
            className="lg:ml-10 md:ml-10 sm:ml-50 flex flex-row"
          >
            พันธมิตรของเรา
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
