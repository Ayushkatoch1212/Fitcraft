"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Grid,
  CircularProgress,
  Chip,
  Divider,
  Button,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import HomeIcon from "@mui/icons-material/Home";
import WcIcon from "@mui/icons-material/Wc";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import LockResetRoundedIcon from "@mui/icons-material/LockResetRounded";

import Sidebar from "@/components/sidebar/Sidebar";
import Topbar from "@/components/navbar/Topbar";
import EditProfileDialog from "@/components/dialogs/EditProfileDialog";
import ChangePasswordDialog from "@/components/dialogs/ChangePasswordDialog";

import { getCustomerProfile } from "@/services/customerService";

interface ProfileDetails {
  Name: string;
  Email: string;
  PhoneNumber: string;
  Address: string;
  Gender: string;
}

const links = [
  { name: "Dashboard", href: "/customer/dashboard" },
  { name: "Tailors", href: "/customer/tailors" },
  { name: "Orders", href: "/customer/orders" },
  { name: "Reviews", href: "/customer/reviews" },
  { name: "Profile", href: "/customer/profile" },
];

export default function CustomerProfile() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const [profile, setProfile] = useState<ProfileDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const result = await getCustomerProfile();
        setProfile(result.data);
      } catch (error) {
        console.error("Failed to fetch customer profile details:", error);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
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

  if (!profile) return null;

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

        <Box sx={{ display: "flex", flexDirection: "column", flex: 1, p: { xs: 2, md: 4 }, maxWidth: "1200px", width: "100%", mx: "auto" }}>
          
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              letterSpacing: "-0.025em",
              mb: 4,
              color: isDark ? "#f8fafc" : "#0f172a",
            }}
          >
            My Profile
          </Typography>

          {/* Profile Main Header Layout Row */}
          <Card
            sx={{
              mb: 4,
              borderRadius: 4,
              background: isDark ? "rgba(30, 41, 59, 0.6)" : "rgba(255, 255, 255, 0.85)",
              backdropFilter: "blur(20px)",
              border: "1px solid",
              borderColor: isDark ? "#334155" : "#e2e8f0",
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.03)",
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 3,
                  flexWrap: "wrap",
                }}
              >
                <Avatar
                  sx={{
                    width: 90,
                    height: 90,
                    fontSize: 32,
                    fontWeight: 700,
                    background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
                    boxShadow: "0 4px 14px rgba(37,99,235,0.25)",
                  }}
                >
                  {profile.Name?.charAt(0)}
                </Avatar>

                <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      color: isDark ? "#f8fafc" : "#0f172a",
                    }}
                  >
                    {profile.Name}
                  </Typography>
                  
                  <Typography variant="body2" sx={{ color: isDark ? "#94a3b8" : "#64748b" }}>
                    {profile.Email}
                  </Typography>

                  <Box sx={{ display: "flex", mt: 0.5 }}>
                    <Chip
                      label="Premium Client"
                      size="small"
                      sx={{
                        fontWeight: 600,
                        backgroundColor: isDark ? "rgba(37,99,235,0.15)" : "rgba(37,99,235,0.08)",
                        color: "#3b82f6",
                        borderRadius: "6px",
                      }}
                    />
                  </Box>
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* Information Fields Content Grid */}
          <Grid container spacing={3}>
            
            {/* Personal Panel Block */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Card
                sx={{
                  borderRadius: 4,
                  height: "100%",
                  background: isDark ? "rgba(30, 41, 59, 0.4)" : "#fff",
                  border: `1px solid ${isDark ? "#334155" : "#e2e8f0"}`,
                  boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, color: isDark ? "#f8fafc" : "#0f172a" }}>
                    Personal Information
                  </Typography>
                  <Divider sx={{ mb: 2.5, borderColor: isDark ? "#334155" : "#e2e8f0" }} />

                  <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Avatar sx={{ bgcolor: isDark ? "rgba(255,255,255,0.05)" : "#f1f5f9", color: isDark ? "#94a3b8" : "#64748b", width: 40, height: 40 }}>
                        <PersonIcon fontSize="small" />
                      </Avatar>
                      <Box sx={{ display: "flex", flexDirection: "column" }}>
                        <Typography variant="caption" sx={{ color: "#94a3b8", fontWeight: 500 }}>Full Name</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: isDark ? "#cbd5e1" : "#334155" }}>{profile.Name}</Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Avatar sx={{ bgcolor: isDark ? "rgba(255,255,255,0.05)" : "#f1f5f9", color: isDark ? "#94a3b8" : "#64748b", width: 40, height: 40 }}>
                        <EmailIcon fontSize="small" />
                      </Avatar>
                      <Box sx={{ display: "flex", flexDirection: "column" }}>
                        <Typography variant="caption" sx={{ color: "#94a3b8", fontWeight: 500 }}>Email Address</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: isDark ? "#cbd5e1" : "#334155" }}>{profile.Email}</Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Avatar sx={{ bgcolor: isDark ? "rgba(255,255,255,0.05)" : "#f1f5f9", color: isDark ? "#94a3b8" : "#64748b", width: 40, height: 40 }}>
                        <PhoneIcon fontSize="small" />
                      </Avatar>
                      <Box sx={{ display: "flex", flexDirection: "column" }}>
                        <Typography variant="caption" sx={{ color: "#94a3b8", fontWeight: 500 }}>Contact Number</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: isDark ? "#cbd5e1" : "#334155" }}>{profile.PhoneNumber || "Not Provided"}</Typography>
                      </Box>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Demographics & Shipping Panel Block */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Card
                sx={{
                  borderRadius: 4,
                  height: "100%",
                  background: isDark ? "rgba(30, 41, 59, 0.4)" : "#fff",
                  border: `1px solid ${isDark ? "#334155" : "#e2e8f0"}`,
                  boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, color: isDark ? "#f8fafc" : "#0f172a" }}>
                    Additional Particulars
                  </Typography>
                  <Divider sx={{ mb: 2.5, borderColor: isDark ? "#334155" : "#e2e8f0" }} />

                  <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Avatar sx={{ bgcolor: isDark ? "rgba(255,255,255,0.05)" : "#f1f5f9", color: isDark ? "#94a3b8" : "#64748b", width: 40, height: 40 }}>
                        <HomeIcon fontSize="small" />
                      </Avatar>
                      <Box sx={{ display: "flex", flexDirection: "column" }}>
                        <Typography variant="caption" sx={{ color: "#94a3b8", fontWeight: 500 }}>Primary Fitting Address</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: isDark ? "#cbd5e1" : "#334155" }}>{profile.Address || "No shipping profile setup"}</Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Avatar sx={{ bgcolor: isDark ? "rgba(255,255,255,0.05)" : "#f1f5f9", color: isDark ? "#94a3b8" : "#64748b", width: 40, height: 40 }}>
                        <WcIcon fontSize="small" />
                      </Avatar>
                      <Box sx={{ display: "flex", flexDirection: "column" }}>
                        <Typography variant="caption" sx={{ color: "#94a3b8", fontWeight: 500 }}>Gender Group</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: isDark ? "#cbd5e1" : "#334155" }}>{profile.Gender || "Unspecified"}</Typography>
                      </Box>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Account Settings Controls Block */}
          <Card
            sx={{
              mt: 4,
              borderRadius: 4,
              background: isDark ? "rgba(30, 41, 59, 0.4)" : "#fff",
              border: `1px solid ${isDark ? "#334155" : "#e2e8f0"}`,
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3, color: isDark ? "#f8fafc" : "#0f172a" }}>
                Security Settings & Customizations
              </Typography>
              
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  flexWrap: "wrap",
                }}
              >
                <Button
                  variant="contained"
                  startIcon={<EditRoundedIcon />}
                  onClick={() => setEditOpen(true)}
                  sx={{
                    borderRadius: 2.5,
                    textTransform: "none",
                    fontWeight: 600,
                    px: 3,
                    py: 1,
                    backgroundColor: "#2563eb",
                    "&:hover": { backgroundColor: "#1d4ed8" }
                  }}
                >
                  Edit Profile Fields
                </Button>

                <Button
                  variant="outlined"
                  startIcon={<LockResetRoundedIcon />}
                  onClick={() => setPasswordOpen(true)}
                  sx={{
                    borderRadius: 2.5,
                    textTransform: "none",
                    fontWeight: 600,
                    px: 3,
                    py: 1,
                    borderColor: isDark ? "#475569" : "#cbd5e1",
                    color: isDark ? "#f8fafc" : "#0f172a",
                    "&:hover": {
                      borderColor: isDark ? "#64748b" : "#94a3b8",
                      backgroundColor: isDark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.01)"
                    }
                  }}
                >
                  Change Password
                </Button>
              </Box>
            </CardContent>
          </Card>

        </Box>
      </Box>

      {/* Profile Modification Dialogue Panel Wrapper */}
      <EditProfileDialog
        open={editOpen}
        onClose={() => setEditOpen(false)}
        profile={{
          Address: profile.Address,
          Gender: profile.Gender,
        }}
      />

      {/* Security Credentials Modification Panel Wrapper */}
      <ChangePasswordDialog
        open={passwordOpen}
        onClose={() => setPasswordOpen(false)}
      />
    </Box>
  );
}