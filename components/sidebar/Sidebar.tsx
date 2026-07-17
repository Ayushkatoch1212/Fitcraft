"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";

import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";

interface SidebarProps {
  links: {
    name: string;
    href: string;
  }[];
}

export default function Sidebar({
  links,
}: SidebarProps) {

  const pathname =
    usePathname();

  const { resolvedTheme } =
    useTheme();

  const isDark =
    resolvedTheme === "dark";

  return (

    <Box
      sx={{
        width: 280,
        minHeight: "100vh",

        display: {
          xs: "none",
          md: "flex",
        },

        flexDirection: "column",

        background: isDark
          ? "linear-gradient(180deg,#0f172a 0%,#111827 100%)"
          : "#ffffff",

        borderRight: isDark
          ? "1px solid #334155"
          : "1px solid #e2e8f0",

        transition:
          "all .3s ease",

        position: "sticky",
        top: 0,
      }}
    >

      {/* Logo */}

      <Box
        sx={{
          px: 4,
          py: 3,
        }}
      >

        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,

            background:
              "linear-gradient(135deg,#2563eb,#7c3aed)",

            WebkitBackgroundClip:
              "text",

            WebkitTextFillColor:
              "transparent",
          }}
        >
          FitCraft
        </Typography>

      </Box>

      <Divider />

      {/* Menu */}

      <List
        sx={{
          px: 2,
          py: 2,
          flex: 1,
        }}
      >

        {links.map((link) => {

          const active =
            pathname ===
            link.href;

          return (

            <Link
              key={link.href}
              href={link.href}
              style={{
                textDecoration:
                  "none",
              }}
            >

              <ListItemButton

                sx={{
                  mb: 1,

                  borderRadius: 3,

                  transition:
                    "all .25s ease",

                  background:
                    active
                      ? "linear-gradient(135deg,#2563eb,#3b82f6)"
                      : "transparent",

                  color:
                    active
                      ? "#ffffff"
                      : isDark
                      ? "#cbd5e1"
                      : "#334155",

                  "&:hover": {

                    transform:
                      "translateX(4px)",

                    background:
                      active
                        ? "linear-gradient(135deg,#2563eb,#3b82f6)"
                        : isDark
                        ? "#1e293b"
                        : "#f1f5f9",
                  },

                  boxShadow:
                    active
                      ? "0 8px 20px rgba(37,99,235,.35)"
                      : "none",
                }}
              >

               <ListItemText
  primary={
    <Typography
      sx={{
        fontWeight: active ? 700 : 500,
        fontSize: "0.95rem",
      }}
    >
      {link.name}
    </Typography>
  }
/>

              </ListItemButton>

            </Link>

          );
        })}

      </List>

      {/* Footer */}

      <Box
        sx={{
          p: 3,
          borderTop: isDark
            ? "1px solid #334155"
            : "1px solid #e2e8f0",
        }}
      >

        <Typography
          variant="body2"
          sx={{
            color: isDark
              ? "#94a3b8"
              : "#64748b",
          }}
        >
          FitCraft v1.0
        </Typography>

      </Box>

    </Box>

  );
}