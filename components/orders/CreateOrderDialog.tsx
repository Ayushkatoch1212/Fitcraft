"use client";

import {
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
} from "@mui/material";

import toast from "react-hot-toast";

import {
  createOrder,
} from "@/services/orderService";

interface Props {
  open: boolean;
  onClose: () => void;
  sellerId: number;
}

export default function CreateOrderDialog({
  open,
  onClose,
  sellerId,
}: Props) {
console.log("type:",typeof sellerId);

  const [form, setForm] =
    useState({
      clothType: "",
      fabricType: "",
      chestSize: "",
      waistSize: "",
      deliveryDate: "",
      additionalNotes: "",
    });

  const handleSubmit =
    async () => {

      try {
        console.log("Submitting order:", {
          sellerId,
          clothType:
            form.clothType,
          fabricType:
            form.fabricType,
          chestSize:
            Number(
              form.chestSize
            ),
        })

        await createOrder({
          sellerId,
          clothType:
            form.clothType,
          fabricType:
            form.fabricType,
          chestSize:
            Number(
              form.chestSize
            ),
          waistSize:
            Number(
              form.waistSize
            ),
          deliveryDate:
            form.deliveryDate,
          additionalNotes:
            form.additionalNotes,
        });

        toast.success(
          "Order Sent Successfully"
        );

        onClose();

      } catch {

        toast.error(
          "Failed to send order"
        );

      }
    };

  return (

    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >

      <DialogTitle>
        Create Order
      </DialogTitle>

      <DialogContent>

        <Stack
        sx={{
            gap:2,
            mt:1
        }}
         
        >

          <TextField
            label="Cloth Type"
            value={
              form.clothType
            }
            onChange={(e)=>
              setForm({
                ...form,
                clothType:
                  e.target.value,
              })
            }
          />

          <TextField
            label="Fabric Type"
            value={
              form.fabricType
            }
            onChange={(e)=>
              setForm({
                ...form,
                fabricType:
                  e.target.value,
              })
            }
          />

          <TextField
            label="Chest Size"
            type="number"
            value={
              form.chestSize
            }
            onChange={(e)=>
              setForm({
                ...form,
                chestSize:
                  e.target.value,
              })
            }
          />

          <TextField
            label="Waist Size"
            type="number"
            value={
              form.waistSize
            }
            onChange={(e)=>
              setForm({
                ...form,
                waistSize:
                  e.target.value,
              })
            }
          />

          {/* <TextField
            type="date"
            value={
              form.deliveryDate
            }
            onChange={(e)=>
              setForm({
                ...form,
                deliveryDate:
                  e.target.value,
              })
            }
          /> */}

          <TextField
            multiline
            rows={4}
            label="Notes"
            value={
              form.additionalNotes
            }
            onChange={(e)=>
              setForm({
                ...form,
                additionalNotes:
                  e.target.value,
              })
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
          Send Request
        </Button>

      </DialogActions>

    </Dialog>

  );
}