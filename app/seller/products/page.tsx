"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
  IconButton,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";

import Sidebar from "@/components/sidebar/Sidebar";
import Topbar from "@/components/navbar/Topbar";

import {
  Product,
  CreateProductDto,
  getSellerProducts,
  createProduct,
  deleteProduct,
} from "@/services/productService";

const links = [
  { name: "Dashboard", href: "/seller/dashboard" },
  { name: "Orders", href: "/seller/orders" },
  { name: "Products", href: "/seller/products" },
  { name: "Profile", href: "/seller/profile" },
  { name: "Earnings", href: "/seller/earnings" },
];

export default function SellerProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<CreateProductDto>({
    name: "",
    description: "",
    price: 0,
    stock: 0,
    imageUrl: "",
  });

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        setLoading(true);
        const result = await getSellerProducts();
        console.log("Products Response:", result);
        if (!cancelled) {
          setProducts(result?.data || []);
        }
      } catch (error) {
        console.error("Load Products Error:", error);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const result = await getSellerProducts();
      setProducts(result?.data || []);
    } catch (error) {
      console.error("Load Products Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    try {
      console.log("Submitting Product:", form);
      const response = await createProduct(form);
      console.log("Create Product Response:", response);

      setForm({
        name: "",
        description: "",
        price: 0,
        stock: 0,
        imageUrl: "",
      });
      setOpen(false);
      await loadProducts();
    } catch (error) {
      console.error("Create Product Error:", error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteProduct(id);
      await loadProducts();
    } catch (error) {
      console.error("Delete Product Error:", error);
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
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 4,
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Products
            </Typography>

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setOpen(true)}
            >
              Add Product
            </Button>
          </Box>

          {loading ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mt: 10,
              }}
            >
              <CircularProgress />
            </Box>
          ) : (
            <Grid container spacing={3}>
              {products.map((product) => (
                <Grid key={product.Id} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card
                    sx={{
                      height: "100%",
                      borderRadius: 4,
                      backgroundColor: "background.paper",
                      backgroundImage: "none",
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="220"
                      image={
                        product.ImageUrl || "https://placehold.co/600x400"
                      }
                      alt={product.Name}
                    />

                    <CardContent
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        height: "calc(100% - 220px)",
                        justifyContent: "space-between",
                      }}
                    >
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          {product.Name}
                        </Typography>

                        <Typography color="text.secondary" sx={{ mt: 1, mb: 2 }}>
                          {product.Description}
                        </Typography>

                        <Typography sx={{ fontWeight: 600 }}>
                          ₹{product.Price}
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                          Stock: {product.Stock}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "flex-end",
                          mt: 2,
                        }}
                      >
                        <IconButton
                          color="error"
                          onClick={() => handleDelete(product.Id)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Box>
      </Box>

      {/* Add Product Dialog */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
        // PaperProps={{
        //   sx: {
        //     backgroundColor: "background.paper",
        //     backgroundImage: "none",
        //     borderRadius: 4,
        //   },
        // }}
      >
        <DialogTitle sx={{ fontWeight: 700 }}>Add Product</DialogTitle>

        <DialogContent dividers sx={{ borderColor: "divider" }}>
          <TextField
            fullWidth
            label="Name"
            sx={{ mt: 1 }}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <TextField
            fullWidth
            label="Description"
            multiline
            rows={3}
            sx={{ mt: 2 }}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <TextField
            fullWidth
            type="number"
            label="Price"
            sx={{ mt: 2 }}
            value={form.price || ""}
            onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
          />

          <TextField
            fullWidth
            type="number"
            label="Stock"
            sx={{ mt: 2 }}
            value={form.stock || ""}
            onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
          />

          <TextField
            fullWidth
            label="Image URL"
            sx={{ mt: 2 }}
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
          />
        </DialogContent>

        <DialogActions sx={{ p: 2.5 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreate}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}