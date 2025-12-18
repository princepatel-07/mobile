import * as React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import "./imgcard.css";

export default function ImageCard() {
  return (
    <section id="service">
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          px: 2,
        }}
      >
        <Card
          sx={{
            maxWidth: 420,
            width: "100%",
            boxShadow: 4,
            borderRadius: 3,
          }}
        >
          {/* Image */}
          <CardMedia
            component="img"
            height="220"
            image="https://t.ctcdn.com.br/-SS76h4yoehNwesb57-Yrs9oMok=/1200x675/smart/i632467.jpeg"
            alt="Sample Image"
            sx={{ objectFit: "cover" }}
          />

          {/* Content */}
          <CardContent>
            <Typography gutterBottom variant="h6" fontWeight={600}>
              Adjusting Color in Photos
            </Typography>

            <Typography variant="body2" color="text.secondary">
              iPhone photos capture and store color information in the Display
              P3 color space, offering a wider range of colors than standard
              sRGB, resulting in more vibrant and realistic images.
            </Typography>
          </CardContent>

          {/* Actions */}
          <CardActions sx={{ justifyContent: "space-between", px: 2 }}>
            <Button size="small">Share</Button>
            <Button size="small">Learn More</Button>
          </CardActions>
        </Card>
      </Box>
    </section>
  );
}
