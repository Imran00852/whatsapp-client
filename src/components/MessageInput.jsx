import { Box, TextField, IconButton } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { useState } from "react";
import { useSendMessageMutation } from "../redux/api/api";
import { toast } from "react-hot-toast";

const MessageInput = ({ activeChat }) => {
  const [text, setText] = useState("");

  const [sendMessage] = useSendMessageMutation();

  const handleSend = async () => {
    if (!text.trim()) return;
    setText("");
    try {
      const res = await sendMessage({
        wa_id: activeChat?.wa_id,
        name: activeChat?.name,
        text,
      });
      console.log(res);
    } catch (err) {
      toast.error(data?.response?.err?.msg);
    }
  };

  return (
    <Box p={2} borderTop="1px solid #ddd" display="flex" gap={1}>
      <TextField
        fullWidth
        size="small"
        placeholder="Type a message"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
      />
      <IconButton color="primary" onClick={handleSend}>
        <SendIcon />
      </IconButton>
    </Box>
  );
};

export default MessageInput;
