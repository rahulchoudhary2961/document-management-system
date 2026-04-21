import React, { useState } from "react";
import {
  Paper,
  InputLabel,
  TextField,
  Box,
  Button,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import bgImage from "../images/bisag_bgImage.jpg";
import axios from "axios";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { palette } = useTheme();
  const primaryColor = palette.primary.main;

  const handleGuestLogin = () => {
    const guestUser = {
      id: 999,
      fname: "Guest",
      lname: "Viewer",
      email: "guest@demo.local",
      userType: "Guest",
      gender: "Other",
      department: "Public Access",
      phone: "N/A",
      profilePicture: "",
      isLoggedIn: true,
    };

    sessionStorage.setItem("isLoggedIn", 1);
    sessionStorage.setItem("user", JSON.stringify(guestUser));
    sessionStorage.setItem("user-type", guestUser.userType);
    window.location.href = "/";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedPassword = password.trim();

    if (email === "") {
      toast.error("Please enter your email id!");
    } else if (trimmedPassword === "") {
      toast.error("Please enter your password!");
    } else if (trimmedPassword.length < 8) {
      toast.error("Please enter an 8-digit password!");
    } else {
      try {
        const result = await axios.post("/login-user", {
          email,
          password,
        });
        const response = result.data;

        if (response.status === "ok") {
          sessionStorage.setItem("isLoggedIn", 1);
          sessionStorage.setItem("user", JSON.stringify(response.user));
          sessionStorage.setItem("user-type", response.user.userType);
          window.location.href = "/";
        } else {
          toast.error("Invalid credentials!");
        }
      } catch (error) {
        console.error("Login error:", error.message);
        toast.error("An error occurred. Please try again.");
      }
    }
  };

  return (
    <Box
      minHeight="100vh"
      width="100%"
      display="flex"
      alignItems="center"
      justifyContent="center"
      sx={{
        backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.58), rgba(15, 23, 42, 0.58)), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "1.5rem",
      }}
    >
      <Paper
        sx={{
          padding: { xs: "2rem", md: "3rem" },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1.5rem",
          width: "100%",
          maxWidth: "44rem",
          borderRadius: "1rem",
          boxShadow: "0 20px 60px rgba(15, 23, 42, 0.22)",
        }}
      >
        <Box textAlign="center">
          <Typography variant="h4" color={primaryColor} fontWeight="bold">
            Login Page
          </Typography>
          <Typography variant="body2" color="text.secondary" marginTop={1}>
            Sign in with a demo account or continue in guest mode to explore the project.
          </Typography>
        </Box>
        <Box component="form" onSubmit={handleSubmit} width="100%">
          <Box width="100%" marginBottom={2}>
            <InputLabel>Enter Your Email:</InputLabel>
            <TextField
              placeholder="Email ID"
              autoComplete="off"
              required
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
            />
          </Box>
          <Box width="100%">
            <InputLabel>Enter Your Password:</InputLabel>
            <TextField
              placeholder="Password"
              autoComplete="off"
              required
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
            />
            <Link to="/forgot-password">
              <Typography variant="body2" color="error" marginTop={1}>
                Forgot Password?
              </Typography>
            </Link>
          </Box>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} marginTop={3}>
            <Button variant="contained" type="submit" fullWidth>
              LOGIN
            </Button>
            <Button variant="outlined" type="button" onClick={handleGuestLogin} fullWidth>
              CONTINUE AS GUEST
            </Button>
          </Stack>
          <Typography variant="body2" color="text.secondary" textAlign="center" marginTop={2}>
            Guest mode is read-only and meant for public portfolio visitors.
          </Typography>
        </Box>
      </Paper>
      <ToastContainer />
    </Box>
  );
};

export default LoginPage;
