"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import {
  Avatar,
  Badge,
  Box,
  CircularProgress,
  Divider,
  List,
  ListItemButton,
  ListItemAvatar,
  ListItemText,
  Paper,
  TextField,
  Typography,
  InputAdornment,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";
import ChatIcon from "@mui/icons-material/Chat";

import { useTheme } from "next-themes";

import Sidebar from "@/components/sidebar/Sidebar";
import Topbar from "@/components/navbar/Topbar";

import {
  Conversation,
  getConversations,
} from "@/services/chatService";

const links = [
  {
    name: "Dashboard",
    href: "/seller/dashboard",
  },
  {
    name: "Orders",
    href: "/seller/orders",
  },
  {
    name: "Products",
    href: "/seller/products",
  },
  {
    name: "Chat",
    href: "/seller/chat",
  },
  {
    name: "Profile",
    href: "/seller/profile",
  },
];

export default function SellerChatPage() {

  const { resolvedTheme } =
    useTheme();

  const isDark =
    resolvedTheme === "dark";

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [conversations, setConversations] =
    useState<Conversation[]>([]);

  useEffect(() => {

    const loadConversations =
      async () => {

        try {

          const response =
            await getConversations();

          setConversations(
            response.data || []
          );

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);

        }

      };

    loadConversations();

  }, []);

  const filtered =
    conversations.filter((c) =>
      c.Name
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (

    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",

        background: isDark
          ? "linear-gradient(135deg,#0f172a 0%,#111827 50%,#1e293b 100%)"
          : "linear-gradient(135deg,#f8fafc 0%,#f1f5f9 50%,#e2e8f0 100%)",
      }}
    >

      <Sidebar
        links={links}
      />

      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >

        <Topbar />

        <Box
          sx={{
            p: 4,
          }}
        >

          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mb: 1,
            }}
          >
            Customer Chats
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              mb: 4,
            }}
          >
            View and respond to customer messages.
          </Typography>

          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 5,

              background:
                isDark
                  ? "rgba(30,41,59,.90)"
                  : "rgba(255,255,255,.95)",

              border: isDark
                ? "1px solid #334155"
                : "1px solid #e2e8f0",

              backdropFilter:
                "blur(12px)",
            }}
          >

            <TextField
              fullWidth
              placeholder="Search customer..."

              value={search}

              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }

              sx={{
                mb: 3,
              }}

              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                },
              }}
            />

            {loading ? (

              <Box
                sx={{
                  py: 8,
                  display: "flex",
                  justifyContent:
                    "center",
                }}
              >
                <CircularProgress />
              </Box>

            ) : filtered.length === 0 ? (

              <Box
                sx={{
                  textAlign: "center",
                  py: 8,
                }}
              >

                <ChatIcon
                  sx={{
                    fontSize: 70,
                    color:
                      "text.secondary",
                    mb: 2,
                  }}
                />

                <Typography
                  variant="h6"
                >
                  No Conversations Found
                </Typography>

              </Box>

            ) : (

              <List>

                {filtered.map(
                  (
                    conversation
                  ) => (

                    <Box
                      key={
                        conversation.Id
                      }
                    >

                      <Link
                        href={`/seller/chat/${conversation.Id}`}
                        style={{
                          textDecoration:
                            "none",
                          color:
                            "inherit",
                        }}
                      >

                        <ListItemButton
                          sx={{
                            borderRadius: 3,
                            py: 2,

                            "&:hover": {
                              background:
                                isDark
                                  ? "#1e293b"
                                  : "#f1f5f9",
                            },
                          }}
                        >

                          <ListItemAvatar>

                            <Badge
                              color="success"
                              overlap="circular"
                              variant="dot"
                            >

                              <Avatar>

                                <PersonIcon />

                              </Avatar>

                            </Badge>

                          </ListItemAvatar>

                          <ListItemText

                            primary={
                              <Typography
                                sx={{
                                  fontWeight: 700,
                                }}
                              >
                                {
                                  conversation.Name
                                }
                              </Typography>
                            }

                            secondary={
                              <Typography
                                variant="body2"
                                color="text.secondary"
                                noWrap
                              >
                                {
                                  conversation.LastMessage
                                }
                              </Typography>
                            }

                          />

                          <Typography
                            variant="caption"
                            color="text.secondary"
                          >
                            {
                              conversation.LastMessageTime
                            }
                          </Typography>

                        </ListItemButton>

                      </Link>

                      <Divider />

                    </Box>

                  )
                )}

              </List>

            )}

          </Paper>

        </Box>

      </Box>

    </Box>

  );

}