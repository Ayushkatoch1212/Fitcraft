"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  Avatar,
} from "@mui/material";

import toast from "react-hot-toast";

import {
  SellerProfile,
  updateSellerProfile,
} from "@/services/sellerService";

interface Props {
  open: boolean;
  onClose: () => void;
  profile: SellerProfile;
  onUpdated: () => void;
}

export default function UpdateProfileDialog({
  open,
  onClose,
  profile,
  onUpdated,
}: Props) {

    const [preview,
setPreview] =
useState("");

  const [form, setForm] =
    useState({
      age: 0,
      address: "",
      experienceYears: 0,
      skills: "",
      bio: "",
      specialization: "",
      profileImage:null as File | null,
    });

    const handleImageUpload = (
e:React.ChangeEvent<HTMLInputElement>
)=>{

const file =
e.target.files?.[0];

if(!file) return;

setForm({
...form,
profileImage:file,
});

setPreview(
URL.createObjectURL(file)
);

};

  useEffect(() => {

    if (profile) {

    setForm({
  age: profile.Age || 0,
  address: profile.Address || "",
  experienceYears: profile.ExperienceYears || 0,
  skills: profile.Skills || "",
  bio: profile.Bio || "",
  specialization: profile.Specialization || "",
  profileImage: null,
});

setPreview(
  profile.ProfileImage
    ? `http://localhost:5000${profile.ProfileImage}`
    : ""
);

    }

  }, [profile]);

  const handleSave =
    async () => {

      try {

const formData =
new FormData();

formData.append(
"age",
String(form.age)
);

formData.append(
"address",
form.address
);

formData.append(
"experienceYears",
String(
form.experienceYears
)
);

formData.append(
"skills",
form.skills
);

formData.append(
"bio",
form.bio
);

formData.append(
"specialization",
form.specialization
);

if(form.profileImage){

formData.append(
"profileImage",
form.profileImage
);

}

await updateSellerProfile(
formData
);
        toast.success(
          "Profile Updated"
        );

        onUpdated();

        onClose();

      } catch {

        toast.error(
          "Failed to update profile"
        );

      }

    };

  return (

    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
    >

      <DialogTitle>
        Update Profile
      </DialogTitle>

      <DialogContent>

        <Stack
          spacing={2}
          sx={{ mt: 1 }}
        >

          <TextField
            label="Age"
            type="number"
            value={form.age}
            onChange={(e)=>
              setForm({
                ...form,
                age:Number(
                  e.target.value
                ),
              })
            }
          />

          <TextField
            label="Address"
            value={form.address}
            onChange={(e)=>
              setForm({
                ...form,
                address:
                  e.target.value,
              })
            }
          />

          <TextField
            label="Experience"
            type="number"
            value={
              form.experienceYears
            }
            onChange={(e)=>
              setForm({
                ...form,
                experienceYears:
                  Number(
                    e.target.value
                  ),
              })
            }
          />

          <TextField
            label="Skills"
            multiline
            rows={2}
            value={form.skills}
            onChange={(e)=>
              setForm({
                ...form,
                skills:
                  e.target.value,
              })
            }
          />

          <TextField
            label="Bio"
            multiline
            rows={3}
            value={form.bio}
            onChange={(e)=>
              setForm({
                ...form,
                bio:
                  e.target.value,
              })
            }
          />

          <TextField
            label="Specialization"
            value={
              form.specialization
            }
            onChange={(e)=>
              setForm({
                ...form,
                specialization:
                  e.target.value,
              })
            }
          />
          

       <Button
  variant="outlined"
  component="label"
>
  Upload Image

  <input
    hidden
    type="file"
    accept="image/*"
    onChange={handleImageUpload}
  />

</Button>
 <Avatar
    src={preview}
    sx={{
      width: 120,
      height: 120,
    }}
  />


        </Stack>
        

      </DialogContent>

      <DialogActions>

        <Button
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
        >
          Save
        </Button>

      </DialogActions>

    </Dialog>

  );

}