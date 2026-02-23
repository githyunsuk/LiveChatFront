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
import { useLocation } from "react-router-dom";

function ChatPage() {
  const [stompClient, setStompClient] = useState(null);
  const [receivedMessages, setReceivedMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");

  const [userId] = useState(() => {
    const saveId = sessionStorage.getItem("userId");
    if (saveId) return saveId;

    const newId = "user_" + crypto.randomUUID();
    sessionStorage.setItem("userId", newId);
    return newId;
  });

  const location = useLocation();
  const userName = location.state?.userName || "익명";

  useEffect(() => {
    const client = new Client({
      brokerURL: "ws://localhost:8080/ws",
      onConnect: () => {
        console.log("연결 성공");
        setStompClient(client);
        client.subscribe("/sub/messages", (message) => {
          setReceivedMessages((prev) => [...prev, JSON.parse(message.body)]);
        });
      },
    });

    client.activate();
    return () => client.deactivate();
  }, []);

  const sendMessage = () => {
    if (stompClient && stompClient.connected && inputMessage.trim()) {
      const chatMessage = {
        userId: userId,
        userName: userName,
        content: inputMessage,
      };
      stompClient.publish({
        destination: "/pub/send",
        body: JSON.stringify(chatMessage),
      });
      setInputMessage("");
    }
  };

  // const endConnection = () => {
  //   if (stompClient && stompClient.connected) {
  //     stompClient.deactivate();
  //     console.log("웹소켓 연결 종료");
  //     setStompClient(null);
  //   }
  // };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "90vh",
        maxWidth: "500px",
        margin: "20px auto",
        boxShadow: "0px 10px 30px rgba(0,0,0,0.1)",
        borderRadius: "16px",
        overflow: "hidden",
        bgcolor: "#f0f2f5",
      }}
    >
      {/* 헤더 영역 */}
      <Box
        sx={{ p: 2, bgcolor: "#1976d2", color: "white", textAlign: "center" }}
      >
        <Typography variant="subtitle1" fontWeight="bold">
          실시간 채팅방
        </Typography>
      </Box>

      {/* 메시지 리스트 영역 */}
      <Box sx={{ flexGrow: 1, overflowY: "auto", p: 3 }}>
        <List sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {receivedMessages.map((message, idx) => {
            const isMe = message.userId === userId;
            return (
              <ListItem
                key={idx}
                disablePadding
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: isMe ? "flex-end" : "flex-start",
                }}
              >
                {/* 닉네임 표시 */}
                <Typography
                  variant="caption"
                  sx={{
                    mb: 0.5,
                    mx: 1,
                    color: "text.secondary",
                    fontSize: "0.7rem",
                    fontWeight: 600,
                  }}
                >
                  {message.userName}
                </Typography>

                {/* 메시지 표시 */}
                <Paper
                  elevation={0}
                  sx={{
                    p: "10px 16px",
                    bgcolor: isMe ? "#1976d2" : "white",
                    color: isMe ? "white" : "black",
                    borderRadius: isMe
                      ? "18px 18px 0px 18px"
                      : "18px 18px 18px 0px",
                    maxWidth: "80%",
                    wordBreak: "break-all",
                  }}
                >
                  <Typography variant="body2">{message.content}</Typography>
                </Paper>
              </ListItem>
            );
          })}
        </List>
      </Box>

      {/* 입력 영역 */}
      <Box
        sx={{
          p: 2,
          bgcolor: "white",
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <TextField
          fullWidth
          size="small"
          placeholder="메시지를 입력하세요..."
          variant="outlined"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && sendMessage()} // 엔터키 전송 추가
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "20px",
              bgcolor: "#f8f9fa",
            },
          }}
        />
        <Button
          variant="contained"
          onClick={sendMessage}
          sx={{
            minWidth: "auto",
            p: 1,
            borderRadius: "50%",
            bgcolor: "#1976d2",
          }}
        >
          <SendIcon />
        </Button>
      </Box>
    </Box>
  );
}

export default ChatPage;
