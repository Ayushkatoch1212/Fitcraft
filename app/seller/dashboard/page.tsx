"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
} from "@mui/material";

import {
  ShoppingBag,
  PendingActions,
  CheckCircle,
  CurrencyRupee,
} from "@mui/icons-material";

import Sidebar from "@/components/sidebar/Sidebar";
import { getSellerDashboard } from "@/services/sellerService";
import Topbar from "@/components/navbar/Topbar";

const links = [
  { name: "Dashboard", href: "/seller/dashboard" },
  { name: "Orders", href: "/seller/orders" },
  { name: "Products", href: "/seller/products" },
  { name: "Profile", href: "/seller/profile" },
  { name: "Earnings", href: "/seller/earnings" },
];

export default function SellerDashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    completedOrders: 0,
    revenue: 0,
  });

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const result = await getSellerDashboard();
        setStats(result);
      } catch (error) {
        console.log(error);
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
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "background.default",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  const cards = [
    {
      title: "Orders",
      value: stats.totalOrders,
      icon: <ShoppingBag color="action" sx={{ fontSize: 32 }} />,
    },
    {
      title: "Pending",
      value: stats.pendingOrders,
      icon: <PendingActions color="action" sx={{ fontSize: 32 }} />,
    },
    {
      title: "Completed",
      value: stats.completedOrders,
      icon: <CheckCircle color="action" sx={{ fontSize: 32 }} />,
    },
    {
      title: "Revenue",
      value: `₹${stats.revenue}`,
      icon: <CurrencyRupee color="action" sx={{ fontSize: 32 }} />,
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "background.default",
        color: "text.primary",
      }}
    >
      <Sidebar links={links} />

      <Box sx={{ flex: 1 }}>
        <Topbar />

        <Box sx={{ p: 4 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mb: 4,
            }}
          >
            Seller Dashboard
          </Typography>

          <Grid container spacing={3}>
            {cards.map((card) => (
              <Grid
                key={card.title}
                size={{
                  xs: 12,
                  sm: 6,
                  lg: 3,
                }}
              >
                <Card
                  sx={{
                    borderRadius: 4,
                    backgroundColor: "background.paper",
                    backgroundImage: "none", // Keeps card background completely flat and seamless in dark mode
                  }}
                >
                  <CardContent sx={{ p: 3, "&:last-child": { pb: 3 } }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Box>
                        <Typography color="text.secondary" sx={{ fontWeight: 500, mb: 0.5 }}>
                          {card.title}
                        </Typography>

                        <Typography
                          variant="h4"
                          sx={{
                            fontWeight: 700,
                          }}
                        >
                          {card.value}
                        </Typography>
                      </Box>

                      {card.icon}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}