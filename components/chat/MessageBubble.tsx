"use client";

import { Box, Typography, useTheme } from "@mui/material";

interface MessageBubbleProps {
  message: string;
  isOwnMessage: boolean;
}

export default function MessageBubble({
  message,
  isOwnMessage,
}: MessageBubbleProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: isOwnMessage ? "flex-end" : "flex-start",
        mb: 2,
        width: "100%",
      }}
    >
      <Box
        sx={{
          maxWidth: { xs: "85%", sm: "70%", md: "60%" },
          px: 2.5,
          py: 1.2,
          borderRadius: isOwnMessage ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
          boxShadow: isDark
            ? "0 2px 8px rgba(0, 0, 0, 0.2)"
            : "0 2px 6px rgba(148, 163, 184, 0.1)",
          
          // Theme-aware dynamic background styling
          backgroundColor: isOwnMessage
            ? "primary.main"
            : isDark
            ? "background.paper"
            : "#ffffff",
          
          // Clear contrasting text color logic
          color: isOwnMessage
            ? "primary.contrastText"
            : "text.primary",

          // Subtle structural border to add clean visibility on any backdrop
          border: `1px solid ${
            isOwnMessage
              ? "transparent"
              : isDark
              ? "rgba(255, 255, 255, 0.08)"
              : "rgba(0, 0, 0, 0.06)"
          }`,
        }}
      >
        <Typography
          variant="body1"
          sx={{
            fontSize: "0.9375rem",
            lineHeight: 1.45,
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
        >
          {message}
        </Typography>
      </Box>
    </Box>
  );
}