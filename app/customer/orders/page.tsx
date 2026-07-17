"use client";

import { useEffect, useState, useMemo } from "react";
import {
  Box,
  Typography,
  CircularProgress,
  Chip,
  Card,
  CardContent,
  Grid,
  TextField,
  InputAdornment,
} from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { useTheme } from "next-themes";
import { 
  Search as SearchIcon, 
  ShoppingBag as BagIcon, 
  CheckCircle as SuccessIcon, 
  HourglassTop as PendingIcon 
} from "@mui/icons-material";

import Sidebar from "@/components/sidebar/Sidebar";
import Topbar from "@/components/navbar/Topbar";
import { getCustomerOrders } from "@/services/orderService";

interface Order {
  Id: number;
  TailorName: string;
  ClothType: string;
  Status: string;
  Price: number;
  DeliveryDate: string;
}

const links = [
  { name: "Dashboard", href: "/customer/dashboard" },
  { name: "Tailors", href: "/customer/tailors" },
  { name: "Orders", href: "/customer/orders" },
  { name: "Reviews", href: "/customer/reviews" },
  { name: "Profile", href: "/customer/profile" },
];

export default function OrdersPage() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const result = await getCustomerOrders();
        setOrders(result.data || []);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  // Soft, readable Status chip theme definitions
  const getStatusStyles = (status: string) => {
    switch (status) {
      case "Accepted":
      case "Completed":
        return {
          bg: isDark ? "rgba(34, 197, 94, 0.15)" : "#e8f5e9",
          color: isDark ? "#4ade80" : "#2e7d32",
        };
      case "Rejected":
      case "Cancelled":
        return {
          bg: isDark ? "rgba(239, 68, 68, 0.15)" : "#ffebee",
          color: isDark ? "#f87171" : "#c62828",
        };
      default:
        return {
          bg: isDark ? "rgba(234, 179, 8, 0.15)" : "#fffde7",
          color: isDark ? "#facc15" : "#f57f17",
        };
    }
  };

  const columns: GridColDef[] = [
    {
      field: "Id",
      headerName: "Order ID",
      flex: 0.8,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 600, color: isDark ? "#94a3b8" : "#64748b" }}>
          #{params.value}
        </Typography>
      ),
    },
    {
      field: "TailorName",
      headerName: "Tailor",
      flex: 1.5,
    },
    {
      field: "ClothType",
      headerName: "Cloth Details",
      flex: 1.2,
    },
    {
      field: "Price",
      headerName: "Price",
      flex: 1,
      valueFormatter: (value) => {
        if (!value) return "₹0";
        return `₹${(value as number).toLocaleString("en-IN")}`;
      },
      cellClassName: "font-semibold",
    },
    {
      field: "Status",
      headerName: "Status",
      flex: 1.2,
      renderCell: (params) => {
        const styles = getStatusStyles(params.value);
        return (
          <Chip
            label={params.value}
            size="small"
            sx={{
              backgroundColor: styles.bg,
              color: styles.color,
              fontWeight: 600,
              borderRadius: "6px",
              border: `1px solid ${styles.color}20`
            }}
          />
        );
      },
    },
    {
      field: "DeliveryDate",
      headerName: "Delivery Date",
      flex: 1.3,
    },
  ];

  // Client side interactive fast filtering
  const filteredOrders = useMemo(() => {
    return orders.filter((order) =>
      Object.values(order).some((val) =>
        String(val).toLowerCase().includes(searchText.toLowerCase())
      )
    );
  }, [orders, searchText]);

  // Derive quick summary values dynamically
  const statsSummary = useMemo(() => {
    return {
      total: orders.length,
      pending: orders.filter(o => o.Status !== "Accepted" && o.Status !== "Rejected" && o.Status !== "Completed").length,
      completed: orders.filter(o => o.Status === "Accepted" || o.Status === "Completed").length
    };
  }, [orders]);

  if (loading) {
    return (
      <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", bgcolor: isDark ? "#0f172a" : "#f8fafc" }}>
        <CircularProgress size={45} thickness={4} sx={{ color: "#4f46e5" }} />
      </Box>
    );
  }

  // Define crisp, highly accessible professional text & background color mappings
  const textColor = "text.primary";

const subTextColor =
  "text.secondary";

// const cardBackground =
//   "background.paper";

const gridBorderColor =
  "divider";

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
       background: (theme) =>
  theme.palette.mode === "dark"
    ? `
      radial-gradient(
        circle at top left,
        rgba(59,130,246,.15),
        transparent 35%
      ),
      ${theme.palette.background.default}
    `
    : `
      radial-gradient(
        circle at top left,
        rgba(37,99,235,.08),
        transparent 35%
      ),
      ${theme.palette.background.default}
    `,
        color: textColor,
        transition: "background 0.3s ease"
      }}
    >
      <Sidebar links={links} />

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Topbar />

        <Box sx={{ p: { xs: 2, md: 4 }, flexGrow: 1 }}>
          
          {/* Header Layout */}
          <Box sx={{ mb: 4, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: "-0.5px", color: textColor }}>
                My Orders
              </Typography>
              <Typography variant="body2" sx={{ color: subTextColor, mt: 0.5 }}>
                Manage, trace, and monitor your custom tailoring requests.
              </Typography>
            </Box>

            {/* Live Search Interactive Box */}
           <TextField
  size="small"
  placeholder="Search orders..."
  value={searchText}
  onChange={(e) => setSearchText(e.target.value)}
  // 1. Modern slotProps API replaces the older InputProps structure
  slotProps={{
    input: {
      startAdornment: (
        <InputAdornment position="start">
          <SearchIcon sx={{ color: subTextColor, fontSize: 20 }} />
        </InputAdornment>
      ),
    },
  }}
  sx={{
    width: { xs: "100%", sm: 260 },
    // 2. Leverages modern slot class targeting instead of raw hardcoded strings
    "& .MuiInputBase-root": {
       bgcolor: "background.paper",
  borderRadius: 3,
    },
    // 3. Targets components elegantly via theme border variables
    "& fieldset": { 
      borderColor: gridBorderColor 
    },
  }}
/>
          </Box>

          {/* Quick Stats Grid Dashboard Section */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {[
              { label: "Total Orders", value: statsSummary.total, icon: <BagIcon sx={{ color: "#4f46e5" }} />, bg: "rgba(79, 70, 229, 0.08)" },
              { label: "Active/Completed", value: statsSummary.completed, icon: <SuccessIcon sx={{ color: "#22c55e" }} />, bg: "rgba(34, 197, 94, 0.08)" },
              { label: "Pending Processing", value: statsSummary.pending, icon: <PendingIcon sx={{ color: "#eab308" }} />, bg: "rgba(234, 179, 8, 0.08)" },
            ].map((stat, idx) => (
              <Grid
              sx={{xs:12,sm:4}}  key={idx}>
                <Card  sx={{
    height: "100%",
    borderRadius: 4,
    bgcolor: "background.paper",
    border: "1px solid",
    borderColor: "divider",

    transition:
      "all .25s ease",

    "&:hover": {
      transform:
        "translateY(-4px)",
      boxShadow: 6,
    },
  }}>
                  <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, "&:last-child": { pb: 2 } }}>
                    <Box sx={{ p: 1.5, borderRadius: "10px", display: "flex", bgcolor: stat.bg }}>
                      {stat.icon}
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: subTextColor, fontWeight: 500, display: "block" }}>
                        {stat.label}
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: textColor }}>
                        {stat.value}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Main Data Container */}
          <Card
          sx={{
    borderRadius: 4,
    bgcolor: "background.paper",
    border: "1px solid",
    borderColor: "divider"
            }}
          >
            <CardContent sx={{ p: 0, "&:last-child": { pb: 0 } }}>
              <DataGrid
                rows={filteredOrders}
                columns={columns}
                getRowId={(row) => row.Id}
                autoHeight
                pageSizeOptions={[5, 10, 20]}
                initialState={{
                  pagination: { paginationModel: { pageSize: 10 } },
                }}
                disableRowSelectionOnClick
                sx={{
                  border: 0,
                  color: textColor,
                  "& .MuiDataGrid-columnHeaders": {
                    bgcolor: "background.default",
                    borderBottom: `1px solid ${gridBorderColor}`,
                    color: textColor,
                  },
                  "& .MuiDataGrid-cell": {
                    borderBottom: `1px solid ${gridBorderColor}`,
                    color: textColor,
                    display: "flex",
                    alignItems: "center"
                  },
                  "& .MuiDataGrid-row:hover": {
                    bgcolor: isDark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.015)",
                  },
                  "& .MuiTablePagination-root": {
                    color: textColor,
                  },
                  "& .MuiDataGrid-footerContainer": {
                    borderTop: `1px solid ${gridBorderColor}`,
                    bgcolor: "background.default",
                  }
                }}
              />
            </CardContent>
          </Card>

        </Box>
      </Box>
    </Box>
  );
}