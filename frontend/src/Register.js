import React, { useState } from 'react';
import { Box, Button, Link, Paper, TextField, Typography } from '@mui/material';
import axios from 'axios';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();


  const [User, setUser] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setUser({
      ...User,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    if (User.password !== User.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/register', User);
      alert(res.data.message);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Register failed');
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
        Register Page
      </Typography>

      <Box
        component="form"
        onSubmit={(e) => {
          e.preventDefault();
          handleRegister();
        }}
        sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
      >
        <TextField
          fullWidth
          label="Enter Your User Name"
          name="username"
          value={User.username}
          onChange={handleChange}
          
        />

        <TextField
          fullWidth
          type="email"
          label="Enter Your Email"
          name="email"
          value={User.email}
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

        <TextField
          fullWidth
          type="password"
          label="Confirm Your Password"
          name="confirmPassword"
          value={User.confirmPassword}
          onChange={handleChange}
          
        />

        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          sx={{ borderRadius: '12px', py: 1.2, mt: 1 }}
        >
          Register
        </Button>

        <Box sx={{ textAlign: 'center', mt: 1 }}>
          <Link component={RouterLink} to="/login" variant="body2" underline="hover">
            Already have an account? Login
          </Link>
        </Box>
      </Box>
    </Paper>
  );
}