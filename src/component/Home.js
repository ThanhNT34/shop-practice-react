import React, { useEffect, useState } from "react";
import axios from "axios";

import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

function Home() {
  const [productList, setProductList] = useState([]);

  const onLoadData = async () => {
    const reponse = await axios.get("https://fakestoreapi.com/products");
    //console.log(reponse);
    setProductList(reponse.data);
  };

  useEffect(() => {
    onLoadData();
  }, []);

  const onAddProduct = (id) => {

  };

  return (
    <div className="Home">
      <div className="Header">
          <h1>Fashion.com</h1>
      </div>

      <div className="ProductList">
        {productList.map((prod) => (
          <Card className="product-card" sx={{ maxWidth: 200 }} key={prod.id}>
            <CardActionArea>
              <CardMedia
                className="product-image"
                component="img"
                height="200"
                image={prod.image}
                alt={prod.title}
              />
              <CardContent className="product-caption">
                <Typography gutterBottom variant="h5" component="div" sx={{ height: 100, overflow: 'auto' }}>
                  {prod.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', height: 200, overflow: 'auto' }}>
                  {prod.description}
                </Typography>
              </CardContent>
            </CardActionArea>
            <Button className="btnDelProduct" variant="contained" onClick={() => onAddProduct(prod.id)}>Thêm sản phẩm</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Home;
