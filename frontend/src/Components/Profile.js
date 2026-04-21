import React, { useState } from "react";
import { Box, Typography, Avatar, Button, Paper } from "@mui/material";
import EditUserProfile from "./EditUserProfile";
import dummyImage from "../images/blank-male.jfif";
import dummyFemaleImage from "../images/blank-female.png";
import CircularIndeterminate from "./CircularProgress";
import ChangePassword from "./ChangePassword";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Profile = () => {
  const user = JSON.parse(sessionStorage.getItem("user"));
  const userType = user?.userType;
  const isGuest = userType === "Guest";
  const [showEditForm, setShowEditForm] = useState(false);

  return user ? (
    <Box display="flex" justifyContent="center">
      <Paper
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "10rem",
          padding: "2rem",
          gap: "1rem",
          width: "60rem",
        }}
      >
        <Box
          width="40%"
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          gap="2rem"
          padding="2rem"
          borderRight="1px solid lightGrey"
        >
          <Avatar
            src={user.gender === "Male" ? dummyImage : dummyFemaleImage}
            sx={{
              width: "150px",
              height: "150px",
            }}
          />
          <Typography variant="h4">
            {user.fname} {user.lname}
          </Typography>
          {(userType === "Admin" || userType === "super-admin") && (
            <Button variant="contained" onClick={() => setShowEditForm((prev) => !prev)}>
              Edit Profile
            </Button>
          )}
          {!isGuest && <ChangePassword />}
          {isGuest && (
            <Typography variant="body2" color="text.secondary" textAlign="center">
              Guest mode is read-only. Use a demo account to test authenticated actions.
            </Typography>
          )}
        </Box>

        <Box
          display="flex"
          flexDirection="column"
          alignItems="flex-start"
          gap="1rem"
          width="60%"
        >
          <Box display="flex" alignItems="center" justifyContent="center" gap="0.5rem">
            <Typography variant="h1">Email: </Typography>
            <Typography>{user.email}</Typography>
          </Box>
          <Box display="flex" alignItems="center" justifyContent="center" gap="0.5rem">
            <Typography variant="h1">Role: </Typography>
            <Typography>{user.userType}</Typography>
          </Box>
          <Box display="flex" alignItems="center" justifyContent="center" gap="0.5rem">
            <Typography variant="h1">Phone:</Typography>
            <Typography>{user.phone}</Typography>
          </Box>
          <Box display="flex" alignItems="center" justifyContent="center" gap="0.5rem">
            <Typography variant="h1">Gender: </Typography>
            <Typography>{user.gender}</Typography>
          </Box>
          <Box display="flex" alignItems="center" justifyContent="center" gap="0.5rem">
            <Typography variant="h1">Department: </Typography>
            <Typography>{user.department}</Typography>
          </Box>
          <Box display="flex" alignItems="center" justifyContent="center" gap="0.5rem">
            <Typography variant="h1">Status: </Typography>
            <Typography>{user.isLoggedIn === true ? "Active" : "Inactive"}</Typography>
          </Box>
        </Box>

        {showEditForm && (userType === "Admin" || userType === "super-admin") && (
          <EditUserProfile showEditForm={showEditForm} />
        )}
      </Paper>
      <ToastContainer />
    </Box>
  ) : (
    <CircularIndeterminate />
  );
};

export default Profile;
