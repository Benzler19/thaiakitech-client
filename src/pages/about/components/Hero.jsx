import * as React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import "../../partner/components/Css/FeaturesX.css";

export default function Hero() {
  return (
    <Box
      id="hero"
      sx={(theme) => ({
        width: "100%",
        backgroundImage:
          theme.palette.mode === "light"
            ? "linear-gradient(180deg, #CEE5FD, #FFF ,#FFF,#FFF, #FFF,#FFF,#CEE5FD)"
            : "linear-gradient(180deg, #02294F, #090E10)",
        backgroundRepeat: "no-repeat",
      })}
    >
      <Container
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pt: { xs: 14, sm: 20 },
          pb: { xs: 8, sm: 12 },
        }}
      >
        <Stack spacing={2} useFlexGap sx={{ width: { xs: "100%", sm: "70%" } }}>
          <Typography
            variant="h1"
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignSelf: "center",
              color: "black",
              textAlign: "center",
              fontSize: "clamp(3.5rem, 10vw, 4rem)",
              animation: 'fadeIn 1.5s ease-in-out',
              fontWidth: "bold",
              fontWeight: "bold",
            }}
          >
            <div className="slideInLeft">
              เกี่ยวกับ
            </div>
            <Typography
              className="slideInRight"
              component="span"
              variant="h1"
              fontSize="bold"
              sx={{
                fontWidth: "bold",
                fontWeight: "bold",
                fontSize: "clamp(3rem, 10vw, 4rem)",
                color: (theme) =>
                  theme.palette.mode === "light"
                    ? "primary.main"
                    : "primary.light",
              }}
            >
              เรา
            </Typography>
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
