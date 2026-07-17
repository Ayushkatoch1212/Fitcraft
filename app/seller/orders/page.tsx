"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Chip,
  TextField,
  CircularProgress,
  Stack,
} from "@mui/material";

import Sidebar from "@/components/sidebar/Sidebar";
import Topbar from "@/components/navbar/Topbar";

import { getSellerOrders, updateOrderStatus } from "@/services/orderService";
import toast from "react-hot-toast";

const links = [
  { name: "Dashboard", href: "/seller/dashboard" },
  { name: "Orders", href: "/seller/orders" },
  { name: "Products", href: "/seller/products" },
  { name: "Profile", href: "/seller/profile" },
  { name: "Earnings", href: "/seller/earnings" },
];

interface Order {
  Id: number;
  CustomerName: string;
  ClothType: string;
  FabricType: string;
  ChestSize: number;
  WaistSize: number;
  DeliveryDate: string;
  AdditionalNotes: string;
  Status: string;
  Price: number;
}

export default function SellerOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [prices, setPrices] = useState<Record<number, number>>({});

  const fetchOrders = async () => {
    try {
      const result = await getSellerOrders();
      setOrders(result.data || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadOrders = async () => {
      await fetchOrders();
    };

    void loadOrders();
  }, []);

  const handleStatus = async (orderId: number, status: string) => {
    try {
      await updateOrderStatus(orderId, {
        status,
        price: prices[orderId] || 0,
      });

      toast.success(`Order ${status}`);
      fetchOrders();
    } catch {
      toast.error("Failed to update order");
    }
  };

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
            Customer Requests
          </Typography>

          {loading ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mt: 8,
              }}
            >
              <CircularProgress />
            </Box>
          ) : (
            <Stack spacing={3}>
              {orders.map((order) => (
                <Paper
                  key={order.Id}
                  elevation={3}
                  sx={{
                    p: 3,
                    borderRadius: 4,
                    backgroundColor: "background.paper",
                    backgroundImage: "none", // Ensures clean dark mode background surfaces
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      gap: 2,
                    }}
                  >
                    <Box>
                      {/* Fixed: Moved variant out of sx prop directly onto Typography component */}
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 700,
                          mb: 1,
                        }}
                      >
                        {order.CustomerName}
                      </Typography>

                      <Typography sx={{ mb: 0.5 }}>
                        <strong>Cloth:</strong> {order.ClothType}
                      </Typography>

                      <Typography sx={{ mb: 0.5 }}>
                        <strong>Fabric:</strong> {order.FabricType}
                      </Typography>

                      <Typography sx={{ mb: 0.5 }}>
                        <strong>Chest:</strong> {order.ChestSize}
                      </Typography>

                      <Typography sx={{ mb: 0.5 }}>
                        <strong>Waist:</strong> {order.WaistSize}
                      </Typography>

                      <Typography sx={{ mb: 0.5 }}>
                        <strong>Delivery:</strong> {order.DeliveryDate}
                      </Typography>

                      <Typography color="text.secondary" sx={{ mt: 1 }}>
                        <strong>Notes:</strong> {order.AdditionalNotes || "None"}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: { xs: "flex-start", sm: "flex-end" },
                        gap: 2,
                      }}
                    >
                      <Chip
                        label={order.Status}
                        color={
                          order.Status === "Accepted"
                            ? "success"
                            : order.Status === "Rejected"
                            ? "error"
                            : "warning"
                        }
                      />

                      <TextField
                        size="small"
                        label="Price"
                        type="number"
                        value={prices[order.Id] || ""}
                        onChange={(e) =>
                          setPrices((prev) => ({
                            ...prev,
                            [order.Id]: Number(e.target.value),
                          }))
                        }
                        sx={{
                          width: 150,
                        }}
                      />

                      <Stack direction="row" spacing={1}>
                        <Button
                          variant="contained"
                          color="success"
                          onClick={() => handleStatus(order.Id, "Accepted")}
                        >
                          Accept
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          onClick={() => handleStatus(order.Id, "Rejected")}
                        >
                          Reject
                        </Button>
                      </Stack>
                    </Box>
                  </Box>
                </Paper>
              ))}
            </Stack>
          )}
        </Box>
      </Box>
    </Box>
  );
}