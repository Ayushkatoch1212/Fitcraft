"use client";

import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  useTheme,
} from "@mui/material";

import Sidebar from "@/components/sidebar/Sidebar";
import Topbar from "@/components/navbar/Topbar";

const links = [
  { name: "Dashboard", href: "/seller/dashboard" },
  { name: "Orders", href: "/seller/orders" },
  { name: "Products", href: "/seller/products" },
  { name: "Profile", href: "/seller/profile" },
  { name: "Earnings", href: "/seller/earnings" },
];

export default function SellerEarnings() {
  const theme = useTheme();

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

      <Box component="main" sx={{ flex: 1 }}>
        <Topbar />

        <Box sx={{ p: 4 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mb: 4,
            }}
          >
            Earnings
          </Typography>

          <Grid container spacing={3}>
            {/* Total Revenue Card */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Card
                sx={{
                  borderRadius: 4,
                  backgroundColor: "background.paper",
                  backgroundImage: "none",
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                <CardContent sx={{ p: 3, "&:last-child": { pb: 3 } }}>
                  <Typography
                    variant="subtitle1"
                    color="text.secondary"
                    sx={{ fontWeight: 500, mb: 1 }}
                  >
                    Total Revenue
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    ₹85,000
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* This Month Card */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Card
                sx={{
                  borderRadius: 4,
                  backgroundColor: "background.paper",
                  backgroundImage: "none",
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                <CardContent sx={{ p: 3, "&:last-child": { pb: 3 } }}>
                  <Typography
                    variant="subtitle1"
                    color="text.secondary"
                    sx={{ fontWeight: 500, mb: 1 }}
                  >
                    This Month
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    ₹15,000
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* Orders Card */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Card
                sx={{
                  borderRadius: 4,
                  backgroundColor: "background.paper",
                  backgroundImage: "none",
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                <CardContent sx={{ p: 3, "&:last-child": { pb: 3 } }}>
                  <Typography
                    variant="subtitle1"
                    color="text.secondary"
                    sx={{ fontWeight: 500, mb: 1 }}
                  >
                    Orders
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    42
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}