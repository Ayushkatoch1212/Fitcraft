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

import {
  useState,
} from "react";

import toast from "react-hot-toast";

import {
  changePassword,
} from "@/services/customerService";

interface Props {
  open:boolean;
  onClose:() => void;
}

export default function ChangePasswordDialog({
  open,
  onClose,
}:Props){

  const [
    currentPassword,
    setCurrentPassword,
  ] = useState("");

  const [
    newPassword,
    setNewPassword,
  ] = useState("");

  const handleSubmit =
    async () => {

      try {

        await changePassword({
          currentPassword,
          newPassword,
        });

        toast.success(
          "Password changed"
        );

        onClose();

      } catch {

        toast.error(
          "Failed to change password"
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
        Change Password
      </DialogTitle>

      <DialogContent>

        <Stack
          sx={{
            gap:2,
            mt:2,
          }}
        >

          <TextField
            label="Current Password"
            type="password"
            value={currentPassword}
            onChange={(e)=>
              setCurrentPassword(
                e.target.value
              )
            }
          />

          <TextField
            label="New Password"
            type="password"
            value={newPassword}
            onChange={(e)=>
              setNewPassword(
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
          onClick={handleSubmit}
        >
          Update Password
        </Button>

      </DialogActions>

    </Dialog>

  );
}