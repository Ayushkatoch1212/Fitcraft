"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import axios from "axios";

import { registerUser } from "@/services/authService";

interface RegisterForm {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  role: "customer" | "seller" | "admin";
}

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState<RegisterForm>({
    name: "",
    email: "",
    password: "",
    phoneNumber: "",
    role: "customer",
  });

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      await registerUser(form);

      toast.success("Account Created Successfully");

      router.push("/login");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Registration Failed"
        );
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-black">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white dark:bg-zinc-900 p-8 rounded-xl shadow-lg"
      >
        <h1 className="text-3xl font-bold mb-6 text-center">
          Create Account
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
          className="w-full p-3 border rounded mb-3"
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
          className="w-full p-3 border rounded mb-3"
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={form.phoneNumber}
          onChange={(e) =>
            setForm({
              ...form,
              phoneNumber: e.target.value,
            })
          }
          className="w-full p-3 border rounded mb-3"
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
          className="w-full p-3 border rounded mb-3"
        />

        <select
          value={form.role}
          onChange={(e) =>
            setForm({
              ...form,
              role: e.target.value as
        | "customer"
        | "seller"
        | "admin",
            })
          }
          className="w-full p-3 border rounded mb-4"
        >
          <option value="customer">
            Customer
          </option>

          <option value="seller">
            Seller
          </option>
        </select>

        <button
          type="submit"
          className="w-full bg-black text-white p-3 rounded hover:opacity-90"
        >
          Register
        </button>
      </form>
    </div>
  );
}