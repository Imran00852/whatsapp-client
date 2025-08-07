import {
  Box,
  Typography,
  Paper,
  Avatar,
  Button,
  CircularProgress,
} from "@mui/material";
import MessageInput from "./MessageInput";
import { getStatusIcon } from "../utils/feature.jsx";
import { useGetChatByWaIdQuery } from "../redux/api/api.js";
import moment from "moment";
import { useEffect, useRef } from "react";

const ChatScreen = ({ activeChat }) => {
  const { data, isLoading } = useGetChatByWaIdQuery(activeChat?.wa_id, {
    skip: !activeChat,
  });

  const bottomRef = useRef(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [data?.messages]);

  if (!activeChat) {
    return (
      <Box
        height="100%"
        display="flex"
        justifyContent="center"
        alignItems="center"
        flexDirection="column"
        sx={{
          backgroundColor: "#f0f2f5",
          textAlign: "center",
          px: 3,
        }}
      >
        <img
          src="/waBG.png"
          alt="WhatsApp Illustration"
          style={{ width: 300, maxWidth: "80%", marginBottom: 24 }}
        />
        <Button variant="contained" color="success">
          Download
        </Button>
        <Typography
          variant="caption"
          color="textSecondary"
          mt={2}
          sx={{ opacity: 0.8 }}
        >
          Your personal messages are end-to-end encrypted
        </Typography>
      </Box>
    );
  }

  return (
    <Box display="flex" flexDirection="column" height="100%">
      {/* Header */}
      <Box
        display="flex"
        alignItems="center"
        gap={2}
        p={1.5}
        sx={{
          overflowX: "auto",
          borderBottom: "1px solid #ddd",
          backgroundColor: "#ffffff",
        }}
      >
        <Avatar />
        <Box>
          <Typography fontWeight={600}>{activeChat.name}</Typography>
          <Typography variant="caption" color="textSecondary">
            {data?.messages?.length
              ? (() => {
                  const lastUserMessage = [...data.messages]
                    .reverse()
                    .find((msg) => msg.from === activeChat.wa_id);

                  return lastUserMessage
                    ? `last seen ${moment(lastUserMessage.timestamp).fromNow()}`
                    : "last seen recently";
                })()
              : "last seen recently"}
          </Typography>
        </Box>
      </Box>

      {/* Messages */}
      <Box
        flex={1}
        px={2}
        py={2}
        sx={{
          backgroundImage: 'url("/wa.webp")',
          backgroundRepeat: "repeat",
          backgroundSize: "cover",
          overflowY: "auto",
          "&::-webkit-scrollbar": {
            width: "6px",
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "transparent",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#c1c1c1",
            borderRadius: "10px",
          },
          "&::-webkit-scrollbar-thumb:hover": {
            backgroundColor: "#999",
          },
        }}
      >
        <>
          {isLoading ? (
            <Box
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              <CircularProgress color="success" />
            </Box>
          ) : (
            data?.messages?.map((msg, index) => {
              const isMe = msg.from !== msg.wa_id;

              return (
                <Box
                  key={msg._id || index}
                  display="flex"
                  justifyContent={isMe ? "flex-end" : "flex-start"}
                  mb={1}
                >
                  <Paper
                    elevation={1}
                    sx={{
                      p: 1.5,
                      maxWidth: "75%",
                      backgroundColor: isMe ? "#DCF8C6" : "#ffffff",
                      borderRadius: 2,
                      borderTopRightRadius: isMe ? 0 : 8,
                      borderTopLeftRadius: !isMe ? 0 : 8,
                      wordBreak: "break-word",
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    <Typography variant="body1">{msg.text}</Typography>
                    <Typography
                      variant="caption"
                      display="flex"
                      justifyContent="flex-end"
                      alignItems="center"
                      gap={0.5}
                      mt={0.5}
                      color="text.secondary"
                    >
                      {moment(msg.timestamp).format("h:mm A")}
                      {isMe && getStatusIcon(msg.status)}
                    </Typography>
                  </Paper>
                </Box>
              );
            })
          )}
          <div ref={bottomRef} />
        </>
      </Box>

      <MessageInput activeChat={activeChat} />
    </Box>
  );
};

export default ChatScreen;
