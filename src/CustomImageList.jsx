import React from 'react'
import MuiImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import ImageListItemBar from '@mui/material/ImageListItemBar';
import IconButton from '@mui/material/IconButton';
import StarBorderIcon from '@mui/icons-material/StarBorder';

function srcset(image, width, height, rows = 1, cols = 1) {
  return {
    src: `${image}?w=${width * cols}&h=${height * rows}&fit=crop&auto=format`,
    srcSet: `${image}?w=${width * cols}&h=${height * rows}&fit=crop&auto=format&dpr=2 2x`,
  };
}

const CustomImageList = () => {
  return (
    <MuiImageList
      sx={{
        paddingLeft: 10,
        // paddingRight:-20,
        width: 1100,
        height: 450,
        transform: 'translateZ(0)',
        
      }}
      rowHeight={200}
      gap={1}
    >
      {itemData.map((item) => {
        const cols = item.featured ? 2 : 1;
        const rows = item.featured ? 2 : 1;

        return (
          <ImageListItem key={item.img} cols={cols} rows={rows}>
            <img
              {...srcset(item.img, 250, 200, rows, cols)}
              alt={item.title}
              loading="lazy"
            />
            <ImageListItemBar
              sx={{
                background:
                  'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)',
              }}
              // title={item.title}
              position="top"
              actionIcon={
                <IconButton sx={{ color: 'white' }} aria-label={`star ${item.title}`}>
                  <StarBorderIcon />
                </IconButton>
              }
              actionPosition="left"
            />
          </ImageListItem>
        );
      })}
    </MuiImageList>
  );
};

const itemData = [
  {
    img: 'https://www.techadvisor.com/wp-content/uploads/2025/12/best-phones-2025-3.jpg?quality=50&strip=all&w=1024',
    
    featured: true,
  },

  {
    img: 'https://cdn.mos.cms.futurecdn.net/SRq2PQZYzuyHnkZbha7RnM-2560-80.jpg',
    title: 'Basketball',
  },
{
    img: 'https://www.globalbrandsmagazine.com/wp-content/uploads/2020/08/Top-10-Mobile-Brands-in-World-1-2.jpg',
    title: 'Mushrooms',
  },
  //
   {
    img: 'https://cdn.mos.cms.futurecdn.net/4cXeXsji2XLS5LqNr4aseB-1920-80.jpg',
    
    featured: true,
    
  },
  <hr />
];

export default CustomImageList;
