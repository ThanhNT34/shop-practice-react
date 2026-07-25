import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../store/AuthContext";

import {
  Box,
  Typography,
  Avatar,
  IconButton,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import HomeIcon from "@mui/icons-material/Home";

function Cart() {
  const [cartInfo, setCartInfo] = useContext(CartContext);
  const [productList, setProductList] = useState([]);

  const onLoadData = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      setProductList(response.data);
    } catch (error) {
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
  const btnHomeClick = () => {
    navigate("/Home");
  };

  const removeItem = (curId) => {
    const updatedCart = cartInfo.filter((item) => item.id !== curId);
    setCartInfo(updatedCart);
  };

  const cartDetails = cartInfo
    .map((item) => {
      const productDetail = productList.find((p) => p.id === item.id);
      return productDetail
        ? { ...productDetail, quantity: item.quantity }
        : null;
    })
    .filter(Boolean);

  const totalPrice = cartDetails.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  return (
    <Box
      className="Cart"
      sx={{
        width: "100%",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <div className="Header">
        <h1 className="logo">Fashion.com</h1>
        <div className="cart-info">
          <HomeIcon
            onClick={() => btnHomeClick()}
            sx={{
              color: "#ffffff",
              fontSize: 32,
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "scale(1.1)",
              },
            }}
          />
        </div>
      </div>

      <div className="CartInfo"
          style={{
            width: "90%",
            margin: "30px auto",
            padding: "20px",
            borderRadius: "5px",
            backgroundColor: "#ffffff",
            boxShadow: "0 2px 10px rgba(0, 0, 0, 0.2)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "20px",
            overflow: "hidden"
          }}
      >
        <Typography variant="h4"
          sx={{
            color: "#8B0000",
          }}
        >
          Thông tin đơn hàng
        </Typography>

        <TableContainer
          component={Paper}
          elevation={3}
          sx={{ borderRadius: 2 }}
        >
          <Table sx={{ minWidth: 650 }}>
            <TableHead sx={{ backgroundColor: "#2c3e50" }}>
              <TableRow>
                <TableCell align="center" sx={{ width: "40%", fontWeight: "bold", color: "#ffffff"}}>
                  Sản phẩm
                </TableCell>
                <TableCell align="center" sx={{ width: "20%", fontWeight: "bold", color: "#ffffff" }}>
                  Đơn giá
                </TableCell>
                <TableCell align="center" sx={{ width: "10%", fontWeight: "bold", color: "#ffffff" }}>
                  Số lượng
                </TableCell>
                <TableCell align="center" sx={{ width: "20%", fontWeight: "bold", color: "#ffffff" }}>
                  Thành tiền
                </TableCell>
                <TableCell align="center" sx={{ width: "10%", fontWeight: "bold", color: "#ffffff" }}>
                  Thao tác
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {cartDetails.map((item) => (
                <TableRow
                  key={item.id}
                >
                  <TableCell component="th" scope="row">
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Avatar
                        variant="square"
                        src={item.image}
                        alt={item.title}
                        sx={{
                          width: 60,
                          height: 60,
                          objectFit: "contain",
                          backgroundColor: "white",
                          mr: 2
                        }}
                      />
                      <Typography
                        variant="subtitle1"
                        noWrap
                        sx={{ maxWidth: 300, fontWeight: 500 }}
                        title={item.title}
                      >
                        {item.title}
                      </Typography>
                    </Box>
                  </TableCell>

                  <TableCell align="center">
                    <Typography variant="body1" fontWeight="bold">
                      ${item.price}
                    </Typography>
                  </TableCell>

                  <TableCell align="center">
                    <Typography variant="body1">{item.quantity}</Typography>
                  </TableCell>

                  <TableCell align="center">
                    <Typography variant="body1" fontWeight="bold">
                      ${(item.price * item.quantity)}
                    </Typography>
                  </TableCell>

                  <TableCell align="center">
                    <IconButton
                      color="error"
                      onClick={() => removeItem(item.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {cartDetails.length > 0 && (
            <Box
              sx={{
                p: 3,
                borderTop: "2px solid #e0e0e0",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
              }}
            >
              <Typography variant="h5" fontWeight="bold" gutterBottom>
                Tổng cộng:{" "}
                <span style={{ color: "#8B0000" }}>
                  ${totalPrice}
                </span>
              </Typography>

              <Button
                variant="contained"
                color="primary"
                size="large"
                sx={{ mt: 2, borderRadius: 2, px: 4, py: 1.5 }}
              >
                Đặt đơn hàng
              </Button>
            </Box>
          )}
        </TableContainer>
      </div>
    </Box>
  );
}

export default Cart;
