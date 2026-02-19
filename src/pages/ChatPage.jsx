import {
  Box,
  TextField,
  Button,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { useState, useEffect } from "react";
import { Client } from "@stomp/stompjs";

function ChatPage() {
  const [stompClient, setStompClient] = useState(null);
  const [receivedMessages, setReceivedMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");

  useEffect(() => {
    const client = new Client({
      brokerURL: "ws://localhost:8080/ws",
      onConnect: () => {
        console.log("연결 성공");
        setStompClient(client);
        client.subscribe("/sub/messages", (message) => {
          setReceivedMessages((prev) => [...prev, message.body]);
        });
      },
    });

    client.activate();
    return () => client.deactivate();
  }, []);

  const sendMessage = () => {
    if (stompClient && stompClient.connected && inputMessage.trim()) {
      stompClient.publish({
        destination: "/pub/send",
        body: inputMessage,
      });
      setInputMessage("");
    }
  };

  const endConnection = () => {
    if (stompClient && stompClient.connected) {
      stompClient.deactivate();
      console.log("웹소켓 연결 종료");
      setStompClient(null);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "90vh",
        maxWidth: "600px",
        margin: "0 auto",
        border: "1px solid #ddd",
        borderRadius: "8px",
        bgcolor: "#f5f5f5",
      }}
    >
      <Box
        sx={{
          p: 2,
          bgcolor: "#1976d2",
          color: "white",
          borderTopLeftRadius: "8px",
          borderTopRightRadius: "8px",
        }}
      >
        <Typography variant="h6">채팅방</Typography>
      </Box>

      {/* 메시지 리스트 영역 */}
      <Box sx={{ flexGrow: 1, overflowY: "auto", p: 2 }}>
        <List>
          {receivedMessages.map((message, idx) => (
            <ListItem key={idx} sx={{ justifyContent: "flex-start" }}>
              <Paper sx={{ p: 1.5, bgcolor: "white" }}>
                <ListItemText primary={message} />
              </Paper>
            </ListItem>
          ))}

          {/* <ListItem sx={{ justifyContent: "flex-end" }}>
            <Paper sx={{ p: 1.5, bgcolor: "#e3f2fd" }}>
              <ListItemText primary="네, 안녕하세요! 무엇을 도와드릴까요?" />
            </Paper>
          </ListItem> */}
        </List>
      </Box>

      {/* 입력 영역 */}
      <Box
        sx={{
          p: 2,
          bgcolor: "white",
          display: "flex",
          gap: 1,
          borderBottomLeftRadius: "8px",
          borderBottomRightRadius: "8px",
        }}
      >
        <TextField
          fullWidth
          size="small"
          placeholder="메시지를 입력하세요..."
          variant="outlined"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
        />
        <Button
          variant="contained"
          endIcon={<SendIcon />}
          onClick={sendMessage}
        />
      </Box>
    </Box>
  );
}

export default ChatPage;
