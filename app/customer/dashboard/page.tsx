"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Button,
  Avatar,

  Divider,
  Chip,
  IconButton,
  Tooltip,
} from "@mui/material";

import {
  ShoppingBag,
  PendingActions,
  CheckCircle,
  Favorite,
  ArrowForward,
  NotificationsActive,
  TrendingUp,
} from "@mui/icons-material";

import { useTheme } from "next-themes";

import Sidebar from "@/components/sidebar/Sidebar";
import Topbar from "@/components/navbar/Topbar";

import { getCustomerDashboard } from "@/services/customerService";

const links = [
  { name: "Dashboard", href: "/customer/dashboard" },
  { name: "Tailors", href: "/customer/tailors" },
  { name: "Orders", href: "/customer/orders" },
  { name: "Reviews", href: "/customer/reviews" },
  { name: "Profile", href: "/customer/profile" },
];

export default function CustomerDashboard() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const router = useRouter();
  
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    completedOrders: 0,
    favorites: 0,
  });

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const data = await getCustomerDashboard();
        setStats(data);
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: isDark ? "#0f172a" : "#f8fafc",
        }}
      >
        <CircularProgress size={50} thickness={4} />
      </Box>
    );
  }

  const cards = [
    {
      id: "all",
      title: "Total Orders",
      value: stats.totalOrders,
      icon: <ShoppingBag />,
      color: "#2563eb",
      description: "Lifetime order volume",
    },
    {
      id: "pending",
      title: "Pending Orders",
      value: stats.pendingOrders,
      icon: <PendingActions />,
      color: "#f59e0b",
      description: "In progress / Awaiting fit",
    },
    {
      id: "completed",
      title: "Completed",
      value: stats.completedOrders,
      icon: <CheckCircle />,
      color: "#10b981",
      description: "Delivered garments",
    },
    {
      id: "favorites",
      title: "Saved Tailors",
      value: stats.favorites,
      icon: <Favorite />,
      color: "#ef4444",
      description: "Your preferred artisans",
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        background: isDark
          ? "linear-gradient(135deg, #0f172a 0%, #111827 50%, #1e293b 100%)"
          : "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)",
      }}
    >
      <Sidebar links={links} />

      <Box sx={{ display: "flex", flex: 1, flexDirection: "column", minWidth: 0 }}>
        <Topbar />

        <Box sx={{ p: { xs: 2, sm: 4 }, maxWidth: "1440px", width: "100%", mx: "auto" }}>
          
          {/* Header Section */}
          <Box 
            sx={{ 
              display: "flex", 
              flexDirection: { xs: "column", sm: "row" }, 
              justifyContent: "space-between", 
              alignItems: { xs: "flex-start", sm: "center" },
              gap: 2,
              mb: 4 
            }}
          >
            <Box>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  letterSpacing: "-0.025em",
                  mb: 1,
                  color: isDark ? "#f8fafc" : "#0f172a",
                }}
              >
                Welcome Back 👋
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: isDark ? "#94a3b8" : "#64748b" }}
              >
                Manage your bespoke orders, track modifications, and contact tailors.
              </Typography>
            </Box>
            
            <Chip 
              icon={<TrendingUp style={{ color: "#10b981" }} />} 
              label="Account Active" 
              variant="outlined"
              sx={{ 
                borderColor: isDark ? "#334155" : "#e2e8f0", 
                color: isDark ? "#f8fafc" : "#0f172a",
                fontWeight: 600,
                backgroundColor: isDark ? "rgba(30,41,59,0.5)" : "rgba(255,255,255,0.5)"
              }} 
            />
          </Box>

          {/* Interactive Metric Cards */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {cards.map((card) => {
              const isSelected = activeFilter === card.id;
              return (
                <Grid key={card.id} size={{ xs: 12, sm: 6, lg: 3 }}>
                  <Card
                    onClick={() => setActiveFilter(card.id)}
                    sx={{
                      borderRadius: 4,
                      cursor: "pointer",
                      background: isDark ? "rgba(30, 41, 59, 0.7)" : "rgba(255, 255, 255, 0.8)",
                      backdropFilter: "blur(20px)",
                      border: "1px solid",
                      borderColor: isSelected 
                        ? card.color 
                        : isDark ? "#334155" : "#e2e8f0",
                      boxShadow: isSelected 
                        ? `0 10px 25px -5px ${card.color}40` 
                        : "0 4px 6px -1px rgba(0,0,0,0.05)",
                      transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        borderColor: card.color,
                        boxShadow: `0 12px 20px -8px ${card.color}50`,
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: "flex", direction: "row", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: isDark ? "#94a3b8" : "#64748b" }}>
                          {card.title}
                        </Typography>
                        <Avatar sx={{ bgcolor: `${card.color}15`, color: card.color, width: 42, height: 42 }}>
                          {card.icon}
                        </Avatar>
                      </Box>
                      <Typography variant="h3" sx={{ fontWeight: 800, mb: 0.5, color: isDark ? "#f8fafc" : "#0f172a" }}>
                        {card.value}
                      </Typography>
                      <Typography variant="caption" sx={{ color: isDark ? "#64748b" : "#94a3b8", display: "block" }}>
                        {card.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>

          {/* Core App Functionality Split Grid */}
          <Grid container spacing={4}>
            
            {/* Quick Actions Panel */}
            <Grid size={{ xs: 12, lg: 7 }}>
              <Card 
                sx={{ 
                  borderRadius: 4, 
                  p: 3, 
                  background: isDark ? "rgba(30, 41, 59, 0.4)" : "#fff",
                  border: `1px solid ${isDark ? "#334155" : "#e2e8f0"}`,
                  boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)"
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, color: isDark ? "#f8fafc" : "#0f172a" }}>
                  Quick Launch Actions
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Button
                      fullWidth
                      onClick={() => router.push("/customer/tailors")}
                      variant="contained"
                      size="large"
                      sx={{
                        py: 2,
                        borderRadius: 3,
                        fontWeight: 600,
                        textTransform: "none",
                        backgroundColor: "#2563eb",
                        "&:hover": { backgroundColor: "#1d4ed8" }
                      }}
                    >
                      Find Tailors
                    </Button>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Button
                      fullWidth
                      onClick={() => router.push("/customer/orders")}
                      variant="outlined"
                      size="large"
                      sx={{
                        py: 2,
                        borderRadius: 3,
                        fontWeight: 600,
                        textTransform: "none",
                        borderColor: isDark ? "#475569" : "#cbd5e1",
                        color: isDark ? "#f8fafc" : "#0f172a",
                        "&:hover": { 
                          borderColor: isDark ? "#64748b" : "#94a3b8",
                          backgroundColor: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.01)"
                        }
                      }}
                    >
                      Track Active Orders
                    </Button>
                  </Grid>
                </Grid>

                <Divider sx={{ my: 4, borderColor: isDark ? "#334155" : "#e2e8f0" }} />

                {/* Sub-Feature Component: Active Pipeline Stream */}
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, color: isDark ? "#f8fafc" : "#0f172a" }}>
                  Live Fitting Status
                </Typography>
                
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {[
                    { label: "Measurements Setup", date: "Completed", verified: true, color: "#10b981" },
                    { label: "Fabric Laser Cutting", date: "In Progress", verified: false, color: "#f59e0b" },
                    { label: "Initial Fitting Session", date: "Scheduled for Oct 14", verified: false, color: "#64748b" },
                  ].map((step, idx) => (
                    <Box 
                      key={idx} 
                      sx={{ 
                        display: "flex",
                        direction: "row", 
                        alignItems: "center", 
                        justifyContent: "space-between",
                        p: 2, 
                        borderRadius: 2, 
                        backgroundColor: isDark ? "rgba(15,23,42,0.4)" : "#f8fafc",
                        border: `1px solid ${isDark ? "#1e293b" : "#f1f5f9"}`
                      }}
                    >
                      <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                        <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: step.color }} />
                        <Typography variant="body2" sx={{ fontWeight: 500, color: isDark ? "#cbd5e1" : "#334155" }}>
                          {step.label}
                        </Typography>
                      </Box>
                      <Chip 
                        label={step.date} 
                        size="small" 
                        sx={{ 
                          fontSize: "0.75rem", 
                          fontWeight: 600,
                          bgcolor: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)" 
                        }} 
                      />
                    </Box>
                  ))}
                </Box>
              </Card>
            </Grid>

            {/* Notification and Feed Stream Panel */}
            <Grid size={{ xs: 12, lg: 5 }}>
              <Card 
                sx={{ 
                  borderRadius: 4, 
                  p: 3, 
                  background: isDark ? "rgba(30, 41, 59, 0.4)" : "#fff",
                  border: `1px solid ${isDark ? "#334155" : "#e2e8f0"}`,
                  boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
                  height: "100%"
                }}
              >
                <Box sx={{ display: "flex", direction: "row", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: isDark ? "#f8fafc" : "#0f172a" }}>
                    Recent Timeline Updates
                  </Typography>
                  <Tooltip title="Configure alerts">
                    <IconButton size="small" sx={{ color: isDark ? "#94a3b8" : "#64748b" }}>
                      <NotificationsActive fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>

                <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  <Box sx={{ position: "relative", pl: 3, borderLeft: "2px solid", borderColor: isDark ? "#334155" : "#e2e8f0" }}>
                    <Box sx={{ position: "absolute", left: -6, top: 4, width: 10, height: 10, borderRadius: "50%", bgcolor: "#2563eb" }} />
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, color: isDark ? "#f8fafc" : "#0f172a" }}>
                      Wedding Suit Blueprint Approved
                    </Typography>
                    <Typography variant="body2" sx={{ color: isDark ? "#94a3b8" : "#64748b", mb: 0.5 }}>
                      Savile Row Tailors verified your physical measurements. Production queue locked.
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#94a3b8", display: "block" }}>
                      2 hours ago
                    </Typography>
                  </Box>

                  <Box sx={{ position: "relative", pl: 3, borderLeft: "2px solid", borderColor: isDark ? "#334155" : "#e2e8f0" }}>
                    <Box sx={{ position: "absolute", left: -6, top: 4, width: 10, height: 10, borderRadius: "50%", bgcolor: "#10b981" }} />
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, color: isDark ? "#f8fafc" : "#0f172a" }}>
                      Tailor Request Accepted
                    </Typography>
                    <Typography variant="body2" sx={{ color: isDark ? "#94a3b8" : "#64748b", mb: 0.5 }}>
                      Master artisan Alessandro Volpe has taken up your Tweed Blazer remodeling project.
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#94a3b8", display: "block" }}>
                      Yesterday at 4:12 PM
                    </Typography>
                  </Box>
                </Box>

                {/* Profile Widget Anchor */}
                <Box 
                  sx={{ 
                    mt: 5, 
                    p: 2, 
                    borderRadius: 3, 
                    backgroundColor: isDark ? "rgba(15,23,42,0.6)" : "#f8fafc",
                    border: `1px solid ${isDark ? "#334155" : "#e2e8f0"}`
                  }}
                >
                  <Box sx={{ display: "flex", direction: "row", gap: 2, alignItems: "center", justifyContent: "space-between" }}>
                    <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                      <Avatar 
                        sx={{ 
                          width: 48, 
                          height: 48, 
                          fontWeight: 700, 
                          fontSize: "1.1rem",
                          background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)",
                          color: "#fff"
                        }}
                      >
                        A
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: isDark ? "#f8fafc" : "#0f172a" }}>
                          Customer Account
                        </Typography>
                        <Typography variant="caption" sx={{ color: isDark ? "#94a3b8" : "#64748b", display: "block" }}>
                          customer@email.com
                        </Typography>
                      </Box>
                    </Box>
                    <IconButton 
                      size="small" 
                      onClick={() => router.push("/customer/profile")}
                      sx={{ 
                        color: "#2563eb",
                        backgroundColor: isDark ? "rgba(37,99,235,0.1)" : "rgba(37,99,235,0.05)",
                        "&:hover": { backgroundColor: "rgba(37,99,235,0.2)" }
                      }}
                    >
                      <ArrowForward fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>

              </Card>
            </Grid>
          </Grid>

        </Box>
      </Box>
    </Box>
  );
}