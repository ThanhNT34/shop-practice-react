import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, TextField, Button } from "@mui/material";

export default function Login() {
  const dfEmail = "user@gmail.com";
  const dfPassword = "password123";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (email === dfEmail && password === dfPassword) {
      navigate("/Home");
    } else {
      alert("Sai email hoặc mật khẩu!");
    }
  };

  return (
    <Box
      sx={{
        width: "500px",
        margin: "200px auto",
        backgroundColor: "#ffffff",
        padding: "50px",
        borderRadius: "8px",
        boxShadow: "0 0 8px rgba(0, 0, 0, 0.5)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h1 style={{color:"#8B0000", padding: "20px" }}>Sign in with Fashion.com</h1>
      <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
        <TextField
          margin="normal"
          required
          fullWidth
          id="email"
          label="Email Address"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          margin="normal"
          required
          fullWidth
          name="password"
          label="Password"
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{ mt: 3, mb: 2 }}
        >
          Đăng nhập
        </Button>
      </Box>
    </Box>
  );
}
