"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import {
  Box,
  Paper,
  Typography,
  Card,
  CardContent,
  Avatar,
  Rating,
  CircularProgress,
  Divider,
  LinearProgress,
} from "@mui/material";

import ReviewsIcon from "@mui/icons-material/Reviews";
import StarIcon from "@mui/icons-material/Star";

import Sidebar from "@/components/sidebar/Sidebar";
import Topbar from "@/components/navbar/Topbar";

import { getSellerReviews } from "@/services/reviewService";

interface Review {
  Id: number;
  Name: string;
  Rating: number;
  Comment: string;
}

const links = [
  { name: "Dashboard", href: "/customer/dashboard" },
  { name: "Tailors", href: "/customer/tailors" },
  { name: "Orders", href: "/customer/orders" },
  { name: "Reviews", href: "/customer/reviews" },
  { name: "Profile", href: "/customer/profile" },
];

export default function ReviewsPage() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadReviews = async () => {
      try {
        // Replace 2 with selected seller id dynamically if needed
        const result = await getSellerReviews(2);
        setReviews(result.data || []);
      } catch (error) {
        console.error("Failed to load seller reviews:", error);
      } finally {
        setLoading(false);
      }
    };
    loadReviews();
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: isDark ? "#0f172a" : "#f8fafc",
      }}
    >
      <Sidebar links={links} />

      <Box
        sx={{
          display: "flex",
          flex: 1,
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        <Topbar />

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            p: { xs: 2, md: 4 },
            background: isDark
              ? "linear-gradient(135deg, #0f172a 0%, #111827 50%, #1e293b 100%)"
              : "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)",
          }}
        >
          {/* Header Section */}
          <Box sx={{ display: "flex", flexDirection: "column", mb: 4 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                letterSpacing: "-0.025em",
                mb: 1,
                color: isDark ? "#f8fafc" : "#0f172a",
              }}
            >
              Tailor Reviews
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: isDark ? "#94a3b8" : "#64748b",
              }}
            >
              Verified customer feedback and workmanship ratings for your orders.
            </Typography>
          </Box>

          {loading ? (
            <Box
              sx={{
                display: "flex",
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                py: 8,
              }}
            >
              <CircularProgress size={45} thickness={4} />
            </Box>
          ) : (
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", lg: "row" },
                gap: 4,
                alignItems: "flex-start",
              }}
            >
              {/* Left Column: Overall Metrics Panel */}
              <Card
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  width: { xs: "100%", lg: 340 },
                  borderRadius: 4,
                  background: isDark ? "rgba(30, 41, 59, 0.6)" : "#fff",
                  border: `1px solid ${isDark ? "#334155" : "#e2e8f0"}`,
                  boxShadow: "0 4px 6px -1px rgba(0,0,0,0.03)",
                  position: { lg: "sticky" },
                  top: { lg: 24 },
                }}
              >
                <CardContent sx={{ p: 3, display: "flex", flexDirection: "column" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
                    <ReviewsIcon sx={{ color: "#2563eb" }} />
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: isDark ? "#f8fafc" : "#0f172a" }}>
                      Performance Rating
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "baseline", gap: 1, mb: 1 }}>
                    <Typography variant="h2" sx={{ fontWeight: 800, color: isDark ? "#f8fafc" : "#0f172a" }}>
                      4.8
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#94a3b8", fontWeight: 600 }}>
                      / 5.0
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                    <Rating value={4.8} precision={0.1} readOnly size="small" emptyIcon={<StarIcon style={{ opacity: 0.35 }} fontSize="inherit" />} />
                    <Typography variant="caption" sx={{ fontWeight: 600, color: isDark ? "#cbd5e1" : "#475569" }}>
                      ({reviews.length} reviews)
                    </Typography>
                  </Box>

                  <Divider sx={{ my: 2, borderColor: isDark ? "#334155" : "#e2e8f0" }} />

                  {/* Visual Progress Breakdown Bar */}
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                    {[
                      { stars: 5, value: 85 },
                      { stars: 4, value: 10 },
                      { stars: 3, value: 5 },
                      { stars: 2, value: 0 },
                      { stars: 1, value: 0 },
                    ].map((row) => (
                      <Box key={row.stars} sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Typography variant="caption" sx={{ minWidth: 40, fontWeight: 600, color: isDark ? "#94a3b8" : "#64748b", display: "flex", alignItems: "center", gap: 0.5 }}>
                          {row.stars} <StarIcon sx={{ fontSize: "0.85rem", color: "#f59e0b" }} />
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={row.value}
                          sx={{
                            flex: 1,
                            height: 6,
                            borderRadius: 3,
                            bgcolor: isDark ? "#1e293b" : "#f1f5f9",
                            "& .MuiLinearProgress-bar": { bgcolor: "#2563eb", borderRadius: 3 },
                          }}
                        />
                        <Typography variant="caption" sx={{ minWidth: 28, textAlign: "right", fontWeight: 600, color: isDark ? "#cbd5e1" : "#334155" }}>
                          {row.value}%
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>

              {/* Right Column: Dynamic Reviews Feed Stream */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                  width: "100%",
                  gap: 2.5,
                }}
              >
                {reviews.map((review) => (
                  <Card
                    key={review.Id}
                    sx={{
                      borderRadius: 4,
                      background: isDark ? "rgba(30, 41, 59, 0.4)" : "#fff",
                      border: `1px solid ${isDark ? "#334155" : "#e2e8f0"}`,
                      boxShadow: "0 4px 6px -1px rgba(0,0,0,0.02)",
                      transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        borderColor: "#2563eb",
                        boxShadow: isDark
                          ? "0 12px 20px -8px rgba(0,0,0,0.5)"
                          : "0 12px 20px -8px rgba(37,99,235,0.1)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          flexWrap: "wrap",
                          gap: 2,
                          mb: 2,
                        }}
                      >
                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                          <Avatar
                            sx={{
                              fontWeight: 700,
                              background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)",
                              color: "#fff",
                            }}
                          >
                            {review.Name?.charAt(0)}
                          </Avatar>
                          <Box sx={{ display: "flex", flexDirection: "column" }}>
                            <Typography
                              variant="subtitle2"
                              sx={{
                                fontWeight: 700,
                                color: isDark ? "#f8fafc" : "#0f172a",
                              }}
                            >
                              {review.Name}
                            </Typography>
                            <Rating
                              value={review.Rating}
                              readOnly
                              size="small"
                              emptyIcon={<StarIcon style={{ opacity: 0.35 }} fontSize="inherit" />}
                              sx={{ mt: 0.25 }}
                            />
                          </Box>
                        </Box>
                        
                        <Typography variant="caption" sx={{ color: "#94a3b8", fontWeight: 500 }}>
                          Verified Purchase
                        </Typography>
                      </Box>

                      <Typography
                        variant="body2"
                        sx={{
                          color: isDark ? "#cbd5e1" : "#475569",
                          lineHeight: 1.6,
                        }}
                      >
                        {review.Comment}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}

                {/* Zero State Fallback Block */}
                {reviews.length === 0 && (
                  <Paper
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      p: 6,
                      textAlign: "center",
                      borderRadius: 4,
                      backgroundColor: isDark ? "rgba(30,41,59,0.2)" : "rgba(0,0,0,0.01)",
                      border: "1px dashed",
                      borderColor: isDark ? "#334155" : "#e2e8f0",
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: 600, color: isDark ? "#94a3b8" : "#64748b" }}>
                      No Reviews Found
                    </Typography>
                    <Typography variant="body2" sx={{ color: isDark ? "#64748b" : "#94a3b8", mt: 0.5 }}>
                      This tailor hasnt received any client feedback streams on this deployment block yet.
                    </Typography>
                  </Paper>
                )}
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}