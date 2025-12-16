import * as React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import "./imgcard.css";
export default function ImageCard() {
  return (
    <section id="service">
    <Card className="mobileCard">
      {/* Image Section */}
      <CardMedia
        component="img"
        className="mobileImage"
        image="https://t.ctcdn.com.br/-SS76h4yoehNwesb57-Yrs9oMok=/1200x675/smart/i632467.jpeg"
        alt="Sample Image"
      />

      {/* Text Content */}
      <CardContent>
        <Typography className="cardTitle" gutterBottom variant="h6" component="div">
          Adjusting Color in Photos
        </Typography>
        <Typography className="cardDesc" variant="body2" color="text.secondary">
          iPhone photos capture and store color information in the Display P3 color space (also referred to as Apple Wide Color), which offers a wider range of colors than the standard sRGB used by many older displays and platforms. This allows for more vibrant and true-to-life colors on modern Apple devices
        </Typography>
      </CardContent>

      {/* Action Buttons */}
      <CardActions className="cardActions">
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
      <br />
      <br />
      <br />
    </Card>
</section>
  );
}
