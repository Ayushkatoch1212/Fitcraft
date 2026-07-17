"use client";

import { useEffect, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  Grid,
  Typography,
} from "@mui/material";
import { Work, Email, Phone, LocationOn } from "@mui/icons-material";
import UpdateProfileDialog
from "@/components/seller/UpdateProfileDialog";

import Sidebar from "@/components/sidebar/Sidebar";
import Topbar from "@/components/navbar/Topbar";
import { getSellerProfile, SellerProfile } from "@/services/sellerService";

const links = [
  { name: "Dashboard", href: "/seller/dashboard" },
  { name: "Orders", href: "/seller/orders" },
  { name: "Products", href: "/seller/products" },
  { name: "Profile", href: "/seller/profile" },
  { name: "Earnings", href: "/seller/earnings" },
];

export default function SellerProfilePage() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<SellerProfile | null>(null);
  const [open,setOpen] =
useState(false);

 const loadProfile =
async()=>{

  try{

    const result =
      await getSellerProfile();

    setProfile(
      result.data
    );

  }catch(error){

    console.log(error);

  }finally{

    setLoading(false);

  }

};

useEffect(()=>{

  loadProfile();

},[]);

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

  if (!profile) {
    return null;
  }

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
            Seller Profile
          </Typography>

          <Card
            sx={{
              borderRadius: 4,
              mb: 4,
              backgroundColor: "background.paper",
              backgroundImage: "none", // Keeps dark mode cards flat and clean
            }}
          >
            <CardContent>
              <Box
                sx={{
                  display: "flex",
                  gap: 3,
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <Avatar
                 src={
profile.ProfileImage
? `http://localhost:5000${profile.ProfileImage}`
: undefined
}
                  sx={{
                    width: 120,
                    height: 120,
                    fontSize: 40,
                    backgroundColor: "primary.main",
                    color: "primary.contrastText",
                  }}
                >
                  {profile.Name?.charAt(0)}
                </Avatar>

                <Box>
                  {/* Fixed: Moved variant from sx to main prop */}
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                    }}
                  >
                    {profile.Name}
                  </Typography>

                  <Typography color="text.secondary">
                    {profile.Specialization}
                  </Typography>

                  <Chip
                    icon={<Work />}
                    label={`${profile.ExperienceYears} Years Experience`}
                    sx={{ mt: 1 }}
                    color="primary"
                  />
                </Box>
              </Box>
            </CardContent>
          </Card>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Card
                sx={{
                  borderRadius: 4,
                  backgroundColor: "background.paper",
                  backgroundImage: "none",
                }}
              >
                <CardContent>
                  {/* Fixed: Moved variant from sx to main prop */}
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                    }}
                  >
                    Contact Information
                  </Typography>

                  <Divider sx={{ my: 2, borderColor: "divider" }} />

                  <Box
                    sx={{
                      display: "flex",
                      gap: 1,
                      mb: 2,
                      alignItems: "center",
                    }}
                  >
                    <Email color="action" />
                    <Typography>{profile.Email}</Typography>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      gap: 1,
                      alignItems: "center",
                    }}
                  >
                    <Phone color="action" />
                    <Typography>{profile.PhoneNumber}</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Card
                sx={{
                  borderRadius: 4,
                  backgroundColor: "background.paper",
                  backgroundImage: "none",
                }}
              >
                <CardContent>
                  {/* Fixed: Moved variant from sx to main prop */}
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                    }}
                  >
                    Additional Details
                  </Typography>

                  <Divider sx={{ my: 2, borderColor: "divider" }} />

                  <Box
                    sx={{
                      display: "flex",
                      gap: 1,
                      mb: 2,
                      alignItems: "center",
                    }}
                  >
                    <LocationOn color="action" />
                    <Typography>{profile.Address}</Typography>
                  </Box>

                  <Typography>
                    <strong style={{ color: "text.primary" }}>Age:</strong>{" "}
                    {profile.Age}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Card
            sx={{
              mt: 3,
              borderRadius: 4,
              backgroundColor: "background.paper",
              backgroundImage: "none",
            }}
          >
            <CardContent>
              {/* Fixed: Moved variant from sx to main prop */}
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                    }}
              >
                Skills
              </Typography>

              <Divider sx={{ my: 2, borderColor: "divider" }} />

              <Typography>{profile.Skills}</Typography>
            </CardContent>
          </Card>

          <Card
            sx={{
              mt: 3,
              borderRadius: 4,
              backgroundColor: "background.paper",
              backgroundImage: "none",
            }}
          >
            <CardContent>
              {/* Fixed: Moved variant from sx to main prop */}
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                }}
              >
                Bio
              </Typography>

              <Divider sx={{ my: 2, borderColor: "divider" }} />

              <Typography>{profile.Bio}</Typography>
            </CardContent>
          </Card>

          <Button
            variant="contained"
            size="large"
            color="primary"
            onClick={()=>
    setOpen(true)
  }
            sx={{
              mt: 4,
            }}
          >
            Update Profile
          </Button>
        </Box>
      </Box>

      {
  profile && (

    <UpdateProfileDialog

      open={open}

      onClose={()=>
        setOpen(false)
      }

      profile={profile}

      onUpdated={
        loadProfile
      }

    />

  )
}
    </Box>
  );
}