import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import { Button,Box,Typography } from '@mui/material';
import axios from 'axios';
import { useNavigate,Link, Router } from 'react-router-dom';

const Login = () => {

  const navigate = useNavigate();

  const [User, setUser] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({
      ...User,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async () => {
    try {
      const res = await axios.post(
        'http://localhost:5000/register',
        User
      );

      alert(res.data.message);

    } catch (err) {
      alert(err.response?.data?.message || "Register failed");
    }
  };

  
  const handleLogin = async () => {
    try {
      const res = await axios.post(
        'http://localhost:5000/login',
        User
      );

      alert(res.data.message);

      if (res.data.success) {
        sessionStorage.setItem("username", res.data.username);
        navigate('/home');
      }

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <Paper
      elevation={12}
      sx={{
        maxWidth: 400,
        mx: 'auto', 
        mt: 8,      
        p: 4,       
        borderRadius: '25px',
      }}
    >
      <Typography variant="h4" component="h1" gutterBottom align="center" fontWeight="bold">
        Login Page
      </Typography>

      <Box
        component="form"
        onSubmit={(e) => {
          e.preventDefault();
          handleLogin();
        }}
        sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
      >
        <TextField
          fullWidth
          label="Enter Your User Name "
          name="username"
          value={User.username}
          onChange={handleChange}
          
        />

       

        <TextField
          fullWidth
          type="password"
          label="Enter Your Password"
          name="password"
          value={User.password}
          onChange={handleChange}
          
        />


        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          sx={{ borderRadius: '12px', py: 1.2 }}
        >
          Login
        </Button>

        <Box sx={{ textAlign: 'center', mt: 1 }}>
          <Link to='/register'>
            Don't Have an Account?
          </Link>
        </Box>
      </Box>
    </Paper>
  )
}

export default Login

