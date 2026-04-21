import React, { useEffect, useState } from "react";
import { Box, IconButton, Badge, Menu, MenuItem, Divider } from "@mui/material";
import axios from "axios";
import NotificationsIcon from "@mui/icons-material/Notifications";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

const NotificationWrapper = () => {
  const user = JSON.parse(sessionStorage.getItem("user"));
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [notifications, setNotifications] = useState([]);
  const [notificationLength, setNotificationLength] = useState(0);
  const isGuest = user?.userType === "Guest";

  useEffect(() => {
    if (!user?.id || isGuest) {
      setNotifications([]);
      setNotificationLength(0);
      return;
    }

    const fetchNotificationsByUserId = async () => {
      try {
        const response = await axios.get(`/getNotificationsByUserId/${user.id}`);
        const { notifications: items } = response.data;
        const unreadNotifications = items.filter(
          (notification) => !notification.readBy.includes(user.id)
        );

        setNotifications(unreadNotifications);
        setNotificationLength(unreadNotifications.length);
      } catch (error) {
        console.error(error.message);
      }
    };

    fetchNotificationsByUserId();
  }, [isGuest, user?.id]);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const markNotificationAsRead = async (userId, notificationId) => {
    try {
      await axios.put("/markNotificationAsRead", {
        userId,
        notificationId,
      });
    } catch (error) {
      console.error("Error marking notification as read:", error.message);
    }
  };

  const handleClose = async () => {
    if (!isGuest) {
      try {
        await Promise.all(
          notifications.map(async (notification) => {
            if (!notification.readBy.includes(user.id)) {
              await markNotificationAsRead(user.id, notification.id);
            }
          })
        );
        setNotificationLength(0);
        setNotifications([]);
      } catch (error) {
        console.error("Error marking notifications as read:", error.message);
      }
    }

    setAnchorEl(null);
  };

  return (
    <Box>
      <IconButton
        size="large"
        aria-label={`show ${notifications.length} notifications`}
        color="inherit"
        onClick={handleClick}
        disabled={isGuest}
      >
        <Badge badgeContent={notificationLength} color="error">
          <NotificationsIcon />
        </Badge>
      </IconButton>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "basic-button",
        }}
      >
        {notifications.length === 0 ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "flex-start",
              borderBottom: "1px solid grey",
              padding: "1rem",
            }}
          >
            <MenuItem disabled>
              {isGuest ? "Notifications are disabled in guest mode" : "No notifications to show"}
            </MenuItem>
            <Divider />
          </Box>
        ) : (
          notifications.map((data, index) => (
            <Box
              key={index}
              display="flex"
              alignItems="center"
              padding="1rem"
              borderBottom="1px solid grey"
            >
              <FiberManualRecordIcon color="primary" sx={{ width: "1rem", height: "1rem" }} />
              <MenuItem>{data.message}</MenuItem>
            </Box>
          ))
        )}
      </Menu>
    </Box>
  );
};

export default NotificationWrapper;
