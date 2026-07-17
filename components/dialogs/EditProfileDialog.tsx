"use client";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
} from "@mui/material";

import { useState } from "react";

import toast from "react-hot-toast";

import {
  updateCustomerProfile,
} from "@/services/customerService";

interface Props {
  open:boolean;
  onClose:() => void;
  profile:{
    Address:string;
    Gender:string;
  };
}

export default function EditProfileDialog({
  open,
  onClose,
  profile,
}:Props){

  const [address,setAddress] =
    useState(profile.Address);

  const [gender,setGender] =
    useState(profile.Gender);

  const handleSave =
    async () => {

      try {

        await updateCustomerProfile({
          address,
          gender,
        });

        toast.success(
          "Profile updated"
        );

        onClose();

        window.location.reload();

      } catch {

        toast.error(
          "Update failed"
        );

      }
    };

  return (

    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
    >

      <DialogTitle>
        Edit Profile
      </DialogTitle>

      <DialogContent>

        <Stack
          sx={{
            gap:2,
            mt:2,
          }}
        >

          <TextField
            label="Address"
            value={address}
            onChange={(e)=>
              setAddress(
                e.target.value
              )
            }
          />

          <TextField
            label="Gender"
            value={gender}
            onChange={(e)=>
              setGender(
                e.target.value
              )
            }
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
          Save Changes
        </Button>

      </DialogActions>

    </Dialog>

  );
}