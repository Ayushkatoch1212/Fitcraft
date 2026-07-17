"use client";

import { useEffect, useState, useMemo } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Chip,
  Button,
  CircularProgress,
  Rating,
  TextField,
  InputAdornment,
} from "@mui/material";
import { useRouter } from "next/navigation";


import SearchIcon from "@mui/icons-material/Search";
import WorkIcon from "@mui/icons-material/Work";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import StarIcon from "@mui/icons-material/Star";
import CreateOrderDialog from "@/components/orders/CreateOrderDialog";

import { useTheme } from "next-themes";
import { getAllTailors } from "@/services/sellerService";
import Topbar from "@/components/navbar/Topbar";
import Sidebar from "@/components/sidebar/Sidebar";

interface Tailor {
  Id: number;
  Name: string;
  Specialization: string;
  ExperienceYears: number;
  Skills: string;
  Address?: string;
  ProfileImage?: string;
  UserId
: number;
}

const links = [
  { name: "Dashboard", href: "/customer/dashboard" },
  { name: "Tailors", href: "/customer/tailors" },
  { name: "Orders", href: "/customer/orders" },
  { name: "Reviews", href: "/customer/reviews" },
  { name: "Profile", href: "/customer/profile" },
];

const QUICK_FILTERS = ["All", "Suits", "Dresses", "Bridal", "Tuxedos", "Alterations"];

export default function CustomerTailors() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const [tailors, setTailors] = useState<Tailor[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [open, setOpen] = useState(false);
  const [sellerId, setSellerId] = useState<number | null>(null);

    const router = useRouter();
    console.log("tailors : ", tailors);


  useEffect(() => {
    const fetchTailors = async () => {
      try {
        const result = await getAllTailors();
        setTailors(result.data || []);
      } catch (error) {
        console.error("Failed to load tailors:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTailors();
  }, []);

  const filteredTailors = useMemo(() => {
    return tailors.filter((tailor) => {
      const matchesSearch =
        tailor.Name?.toLowerCase().includes(search.toLowerCase()) ||
        tailor.Specialization?.toLowerCase().includes(search.toLowerCase()) ||
        tailor.Skills?.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        tailor.Specialization?.toLowerCase().includes(selectedCategory.toLowerCase());

      return matchesSearch && matchesCategory;
    });
  }, [tailors, search, selectedCategory]);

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

  return (
    <>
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
              transition: "all .3s ease",
            }}
          >
            {/* Header Content Section */}
            <Box sx={{ display: "flex", flexDirection: "column", mb: 4 }}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  letterSpacing: "-0.025em",
                  color: isDark ? "#fff" : "#111827",
                  mb: 1,
                }}
              >
                Find Professional Tailors
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: isDark ? "#94a3b8" : "#64748b",
                }}
              >
                Discover and secure commissions with world-class artisans specialized in bespoke garments.
              </Typography>
            </Box>

            {/* Interactive Search & Filter Controls Group */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 4 }}>
              <TextField
                fullWidth
                placeholder="Search master tailors by name, craft, or style specialization..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    backgroundColor: isDark ? "rgba(30, 41, 59, 0.7)" : "#ffffff",
                    backdropFilter: "blur(8px)",
                    color: isDark ? "#ffffff" : "#111827",
                    borderRadius: "16px",
                    "& fieldset": {
                      borderColor: isDark ? "#334155" : "#e2e8f0",
                    },
                    "&:hover fieldset": {
                      borderColor: "#2563eb",
                    },
                  },
                }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon sx={{ color: isDark ? "#64748b" : "#94a3b8" }} />
                      </InputAdornment>
                    ),
                  },
                }}
              />

              {/* Dynamic Tag Category Filter Row */}
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, py: 0.5 }}>
                {QUICK_FILTERS.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <Chip
                      key={category}
                      label={category}
                      onClick={() => setSelectedCategory(category)}
                      sx={{
                        fontWeight: 600,
                        px: 1,
                        borderRadius: "10px",
                        transition: "all 0.2s ease",
                        backgroundColor: isActive
                          ? "#2563eb"
                          : isDark ? "rgba(30, 41, 59, 0.5)" : "rgba(255, 255, 255, 0.8)",
                        color: isActive ? "#fff" : isDark ? "#cbd5e1" : "#475569",
                        border: "1px solid",
                        borderColor: isActive ? "#2563eb" : isDark ? "#334155" : "#e2e8f0",
                        "&:hover": {
                          backgroundColor: isActive ? "#1d4ed8" : isDark ? "#334155" : "#cbd5e1",
                        },
                      }}
                    />
                  );
                })}
              </Box>
            </Box>

            {/* Artisans Grid Layout */}
            <Grid container spacing={3}>
              {filteredTailors.map((tailor) => (
                <Grid key={tailor.Id} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      height: "100%",
                      background: isDark ? "rgba(30, 41, 59, 0.6)" : "rgba(255, 255, 255, 0.85)",
                      backdropFilter: "blur(20px)",
                      border: "1px solid",
                      borderColor: isDark ? "#334155" : "#e2e8f0",
                      borderRadius: 5,
                      boxShadow: "0 4px 6px -1px rgba(0,0,0,0.03)",
                      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      "&:hover": {
                        transform: "translateY(-6px)",
                        borderColor: "#2563eb",
                        boxShadow: isDark
                          ? "0 20px 30px -10px rgba(0,0,0,0.6)"
                          : "0 20px 30px -10px rgba(37,99,235,0.15)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3, display: "flex", flexDirection: "column", flexGrow: 1 }}>
                      
                      {/* Identity Row */}
                      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2.5 }}>
                        <Avatar
                          src={tailor.ProfileImage}
                          sx={{
                            width: 64,
                            height: 64,
                            border: "2px solid",
                            borderColor: "#2563eb",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                          }}
                        >
                          {tailor.Name?.charAt(0)}
                        </Avatar>

                        <Box sx={{ display: "flex", flexDirection: "column" }}>
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 700,
                              lineHeight: 1.2,
                              color: isDark ? "#fff" : "#111827",
                              mb: 0.5,
                            }}
                          >
                            {tailor.Name}
                          </Typography>
                          
                          {/* Rating Metric Group */}
                          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                            <Rating
                              value={4.8}
                              precision={0.5}
                              readOnly
                              size="small"
                              emptyIcon={<StarIcon style={{ opacity: 0.35 }} fontSize="inherit" />}
                            />
                            <Typography variant="caption" sx={{ fontWeight: 600, color: isDark ? "#94a3b8" : "#64748b" }}>
                              4.8
                            </Typography>
                          </Box>
                        </Box>
                      </Box>

                      {/* Craft Designation Specialty Block */}
                      <Box sx={{ display: "flex", mb: 2 }}>
                        <Chip
                          icon={<WorkIcon sx={{ fontSize: "1rem !important" }} />}
                          label={tailor.Specialization}
                          size="small"
                          sx={{
                            fontWeight: 600,
                            backgroundColor: isDark ? "rgba(37,99,235,0.15)" : "rgba(37,99,235,0.08)",
                            color: "#3b82f6",
                            borderRadius: "8px",
                            "& .MuiChip-icon": { color: "#3b82f6" }
                          }}
                        />
                      </Box>

                      {/* Technical Credentials Metrics */}
                      <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 2.5, flexGrow: 1 }}>
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <Typography variant="body2" sx={{ fontWeight: 500, color: isDark ? "#94a3b8" : "#64748b" }}>
                            Experience:
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600, color: isDark ? "#cbd5e1" : "#334155" }}>
                            {tailor.ExperienceYears} Years Master Craft
                          </Typography>
                        </Box>

                        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                          <Typography variant="body2" sx={{ fontWeight: 500, color: isDark ? "#94a3b8" : "#64748b" }}>
                            Skills:
                          </Typography>
                          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                            {tailor.Skills?.split(",").map((skill, index) => (
                              <Chip
                                key={index}
                                label={skill.trim()}
                                size="small"
                                sx={{
                                  fontSize: "0.725rem",
                                  fontWeight: 500,
                                  height: "20px",
                                  backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
                                  color: isDark ? "#cbd5e1" : "#475569"
                                }}
                              />
                            ))}
                          </Box>
                        </Box>
                      </Box>

                      {/* Location Pin Anchor */}
                      {tailor.Address && (
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.75,
                            mb: 3,
                            color: isDark ? "#64748b" : "#94a3b8",
                          }}
                        >
                          <LocationOnIcon sx={{ fontSize: "1.1rem" }} />
                          <Typography variant="body2" noWrap sx={{ color: isDark ? "#94a3b8" : "#64748b" }}>
                            {tailor.Address}
                          </Typography>
                        </Box>
                      )}

                      {/* CTA Direct Interactive Component Button */}
                      <Button
                        variant="contained"
                        fullWidth
                        size="large"
                        onClick={() => {
                           console.log("tailor =", tailor);
  console.log("tailor.Id =", tailor.Id);
  console.log("typeof =", typeof tailor.Id);
  console.log("isArray =", Array.isArray(tailor.Id));
                          setSellerId(tailor.UserId
);
                          setOpen(true);
                        }}
                        sx={{
                          mt: "auto",
                          borderRadius: 3,
                          textTransform: "none",
                          fontWeight: 700,
                          py: 1.25,
                          backgroundColor: "#2563eb",
                          boxShadow: "0 4px 12px rgba(37,99,235,0.2)",
                          "&:hover": {
                            backgroundColor: "#1d4ed8",
                            boxShadow: "0 6px 16px rgba(37,99,235,0.3)",
                          },
                        }}
                      >
                        Book Consultation
                      </Button>
                      <Button
  variant="outlined"
  onClick={() =>
    router.push(
      `/customer/chat/${tailor.UserId}`
    )
  }
>
  Chat
</Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Zero State Fallback Block */}
            {filteredTailors.length === 0 && (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  mt: 10,
                  py: 6,
                  px: 2,
                  borderRadius: 4,
                  backgroundColor: isDark ? "rgba(30,41,59,0.2)" : "rgba(0,0,0,0.01)",
                  border: "1px dashed",
                  borderColor: isDark ? "#334155" : "#e2e8f0"
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600, color: isDark ? "#94a3b8" : "#64748b", mb: 1 }}>
                  No Artisans Match Your Filter
                </Typography>
                <Typography variant="body2" sx={{ color: isDark ? "#64748b" : "#94a3b8", maxWidth: 400 }}>
                  Try updating your search phrase parameters or select another luxury segment specialty group above.
                </Typography>
              </Box>
            )}
          </Box>
        </Box>
      </Box>

      {/* Booking Dialogue Primitive Anchor Overlay */}
      {sellerId && (
        <CreateOrderDialog
          open={open}
          onClose={() => setOpen(false)}
          sellerId={sellerId}
        />
      )}
    </>
  );
}