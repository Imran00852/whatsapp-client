import {
  Box,
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Typography,
  Divider,
  CircularProgress,
} from "@mui/material";
import { getStatusIcon } from "../utils/feature.jsx";
import { useGetAllChatsQuery } from "../redux/api/api.js";
import moment from "moment";
import { useEffect } from "react";
import { toast } from "react-hot-toast";

const ChatList = ({ onSelect, activeChat }) => {
  const { data, isLoading, isError, error } = useGetAllChatsQuery();

  useEffect(() => {
    if (isError) {
      toast.error(error.data.msg);
    }
  }, [isError, error]);

  if (isLoading) {
    return (
      <Box
        height="100%"
        display="flex"
        justifyContent="center"
        alignItems="center"
      >
        <CircularProgress color="success" />
      </Box>
    );
  }

  return (
    <Box p={2} overflow="auto" height="100%">
      <Typography variant="h6" mb={2} color="#5FFC7B" sx={{ fontWeight: 600 }}>
        WhatsApp
      </Typography>
      <List>
        {data?.chats?.map((chat, index) => (
          <Box key={chat.wa_id}>
            <ListItem
              button
              onClick={() => onSelect(chat)}
              selected={activeChat?.wa_id === chat.wa_id}
              sx={{
                backgroundColor:
                  activeChat?.wa_id === chat.wa_id ? "#f0f0f0" : "transparent",
                "&:hover": {
                  backgroundColor: "#f5f5f5",
                },
                alignItems: "flex-start",
              }}
            >
              <ListItemAvatar>
                <Avatar />
              </ListItemAvatar>

              <ListItemText
                primary={
                  <Box display="flex" justifyContent="space-between">
                    <Typography fontWeight={600}>{chat.name}</Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: "#888", marginLeft: 1 }}
                    >
                      {moment(chat.lastTimestamp).calendar(null, {
                        sameDay: "[Today]",
                        lastDay: "[Yesterday]",
                        lastWeek: "MMM D",
                        sameElse: "MMM D",
                      })}
                    </Typography>
                  </Box>
                }
                secondary={
                  <Box display="flex" alignItems="center" gap={0.5}>
                    {chat.from === "me" && getStatusIcon(chat.status)}
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      noWrap
                      sx={{ maxWidth: "180px" }}
                    >
                      {chat.lastMessage}
                    </Typography>
                  </Box>
                }
              />
            </ListItem>
            {index < data?.chats?.length - 1 && <Divider />}
          </Box>
        ))}
      </List>
    </Box>
  );
};

export default ChatList;
