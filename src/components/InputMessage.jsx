import { Box, Button, TextField } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

function InputMessage( {inputMessage, setInputMessage, sendMessage}) {
  return (
    <Box
      sx={{
        p: 3,
        bgcolor: "#ffffff",
        borderTop: "1px solid #f0f0f0",
        display: "flex",
        alignItems: "center",
        gap: 2,
      }}
    >
      <TextField
        fullWidth
        placeholder="Type a message..."
        variant="standard"
        InputProps={{ disableUnderline: true }}
        value={inputMessage}
        onChange={(e) => setInputMessage(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        sx={{
          bgcolor: "#f4f7f9",
          borderRadius: "12px",
          p: "8px 16px",
        }}
      />
      <Button
        variant="contained"
        onClick={sendMessage}
        sx={{
          minWidth: "50px",
          height: "50px",
          borderRadius: "12px",
          bgcolor: "#1976d2",
          boxShadow: "0 4px 14px 0 rgba(25,118,210,0.39)",
          "&:hover": { bgcolor: "#1565c0" },
        }}
      >
        <SendIcon />
      </Button>
    </Box>
  );
}

export default InputMessage;
