import DoneIcon from "@mui/icons-material/Done";
import DoneAllIcon from "@mui/icons-material/DoneAll";

export const getStatusIcon = (status) => {
  switch (status) {
    case "sent":
      return <DoneIcon fontSize="small" sx={{ color: "#888" }} />;
    case "delivered":
      return <DoneAllIcon fontSize="small" sx={{ color: "#888" }} />;
    case "read":
      return <DoneAllIcon fontSize="small" sx={{ color: "#34B7F1" }} />;
    default:
      return null;
  }
};
