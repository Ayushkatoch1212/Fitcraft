"use client";

import ThemeToggle from "../ThemeToggle";

import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Avatar,
  Chip,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import { useRouter } from "next/navigation";

import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";

import ChatRoundedIcon from "@mui/icons-material/ChatRounded";

export default function Topbar() {
  const router = useRouter();

const user =
  typeof window !== "undefined"
    ? JSON.parse(
        localStorage.getItem("user") || "{}"
      )
    : null;

    const handleChat = () => {

  if (!user?.role)
    return;

  if (user.role === "seller") {

    router.push("/seller/chat");

  } else {

    router.push("/customer/chat");

  }

};
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        borderBottom: (theme) =>
          `1px solid ${theme.palette.divider}`,

        backdropFilter: "blur(12px)",

        background:
          "rgba(255,255,255,0.85)",

        ".dark &": {
          background:
            "rgba(15,23,42,0.85)",
        },
      }}
    >
      <Toolbar
        sx={{
          minHeight: "72px !important",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {/* Left Side */}
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              letterSpacing: 0.5,
            }}
          >
            Dashboard
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Welcome back to FitCraft
          </Typography>
        </Box>

        {/* Right Side */}
       <Box
  sx={{
    display: "flex",
    alignItems: "center",
    gap: 2,
  }}
>

  <Chip
    icon={<DashboardIcon />}
    label="Online"
    color="success"
    variant="outlined"
    sx={{
      borderRadius: 3,
      fontWeight: 600,
    }}
  />

  <IconButton
    onClick={handleChat}
    sx={{
      bgcolor: "action.hover",
      "&:hover": {
        bgcolor: "primary.main",
        color: "#fff",
      },
    }}
  >
    <Badge
      color="error"
      badgeContent={0}
      invisible
    >
      <ChatRoundedIcon />
    </Badge>
  </IconButton>

  <Avatar
    sx={{
      width: 38,
      height: 38,
      bgcolor: "primary.main",
      fontWeight: 700,
    }}
  >
    {user?.name
      ? user.name
          .charAt(0)
          .toUpperCase()
      : "A"}
  </Avatar>

  <ThemeToggle />

</Box>
      </Toolbar>
    </AppBar>
  );
}