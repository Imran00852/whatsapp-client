import { Box } from "@mui/material";
import ChatList from "../components/ChatList";
import ChatScreen from "../components/ChatScreen";
import { useState } from "react";

const Home = () => {
  const [activeChat, setActiveChat] = useState(null);

  return (
    <Box
      display="flex"
      height="100vh"
      width="100vw"
      sx={{
        overflowX: "auto",
        overflowY: "hidden",
        whiteSpace: "nowrap",
      }}
    >
      {/* Chat List - Left Side */}
      <Box
        sx={{
          flex: "1 1 0",
          minWidth: "300px",
          maxWidth: "600px",
          borderRight: "1px solid #ddd",
          height: "100%",
        }}
      >
        <ChatList
          onSelect={(chat) => setActiveChat(chat)}
          activeChat={activeChat}
        />
      </Box>

      {/* Chat Screen - Right Side */}
      <Box
        sx={{
          flex: "1 1 0",
          minWidth: "300px",
          maxWidth: "600px",
          height: "100%",
        }}
      >
        <ChatScreen activeChat={activeChat} />
      </Box>
    </Box>
  );
};

export default Home;
