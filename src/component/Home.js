import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CartContext } from '../store/AuthContext';
import './Home.css';

import { 
  Button, Card, CardContent, CardMedia, 
  Typography, CardActionArea
} from '@mui/material';

import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';


function Home() {
  const [cartInfo, setCartInfo] = useContext(CartContext);
  const [productList, setProductList] = useState([]);

  const onLoadData = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      setProductList(response.data);
    }
    catch (error) {
      console.error("Lỗi khi tải danh sách:", error);
    }
  };

  useEffect(() => {
    onLoadData();
  }, []);

  useEffect(() => {
      localStorage.setItem("cartStorage", JSON.stringify(cartInfo));
    }, [cartInfo]);

  const navigate = useNavigate();
  const btnCartClick = () => {
    navigate("/Cart");
  };

  const onAddProduct = (prod) => {
    const itemCur = prod.id;
    let _exists = cartInfo.findIndex((item) => item.id === itemCur);
    let newCartInfo;

    if (_exists===-1) {
      const newItem = {"id": itemCur, "quantity": 1, "price": prod.price};
      newCartInfo = [...cartInfo, newItem];
    }
    else {
      newCartInfo = cartInfo.map((item) => {
        if (item.id === itemCur) {
          return { ...item, quantity: item.quantity + 1 };
        }
        return item;
      });
    }

    setCartInfo(newCartInfo);    
  };

  return (
    <div className="Home">
      <div className="Header">
        <h1 className="logo">Fashion.com</h1>
        <div className="cart-info">
            <ShoppingCartIcon
              onClick= {() => btnCartClick()}
              sx={{ 
                color: "#ffffff",
                fontSize: 32,
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "scale(1.1)"
                }
              }}/>
        </div>
      </div>

      <div className="ProductList">
          {productList.map((prod) => (
            <Card className="product-card" key={prod.id}>
              <CardActionArea className="card-action">
                <div className="image-container">
                  <CardMedia
                    component="img"
                    className="product-image"
                    image={prod.image}
                    alt={prod.title}
                  />
                </div>
                <CardContent className="product-content">
                  <Typography 
                    variant="h6" 
                    component="div" 
                    className="product-title"
                  >
                    {prod.title}
                  </Typography>
                  
                  <Typography 
                    variant="div"
                    className="product-price"
                  >
                    ${prod.price}
                  </Typography>

                  <Typography 
                    variant="body2"
                    color="text.secondary"
                    className="product-desc"
                  >
                    {prod.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
              
              <div className="card-footer">
                <Button 
                  fullWidth
                  variant="contained" 
                  color="primary"
                  onClick={() => onAddProduct(prod)}
                >
                  Thêm vào giỏ
                </Button>
              </div>
            </Card>
          ))}
      </div>
    </div>
  );
}

export default Home;