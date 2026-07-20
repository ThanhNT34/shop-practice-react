import React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from '@mui/material/Button';

function Login() {
  return (
    <Box
      className="Login"
      component="form"
      sx={{ "& > :not(style)": { m: 1, width: "25ch" } }}
      noValidate
      autoComplete="off"
    >
        <h2>Sign in with shop</h2>
        <TextField id="user-name" label="User Name" variant="outlined" />
        <TextField id="user-password" label="Password" variant="outlined" />
        <Button variant="contained">Contained1</Button>
    </Box>
  );
}

export default Login;
