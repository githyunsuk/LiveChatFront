import {
  Box,
  TextField,
  Button,
  Typography,
  IconButton,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import { useState, useEffect } from "react";
import { Client } from "@stomp/stompjs";
import { useLocation, useNavigate } from "react-router-dom";
import ChatMessage from "../components/ChatMessage";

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
  const navigate = useNavigate();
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
    height: "85vh",      // 약간 띄워서 데스크탑 앱 느낌
    maxWidth: "800px",    // PC용은 조금 더 넓게 (500 -> 800)
    margin: "40px auto",  // 상단 여백 추가
    boxShadow: "0px 20px 50px rgba(0,0,0,0.15)", // 더 깊은 그림자
    borderRadius: "20px",
    overflow: "hidden",
    bgcolor: "#ffffff",   // 메인 바디는 화이트
    border: "1px solid #e0e0e0" // 테두리 추가
  }}
>
  {/* 헤더 영역 - 좀 더 세련된 다크 블루나 화이트 추천 */}
  <Box
    sx={{
      p: "20px 24px",
      bgcolor: "#ffffff", // 화이트 헤더
      color: "#333",      // 어두운 텍스트
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between", 
      borderBottom: "1px solid #f0f0f0",
      position: "relative",
    }}
  >
    {/* 버튼과 제목 배치는 유지하되 색상만 변경 */}
    <IconButton onClick={() => navigate(-1)} size="small" sx={{ color: "#1976d2" }}>
      <ArrowBackIosNewIcon fontSize="small" />
    </IconButton>
    <Typography variant="h6" fontWeight="800" sx={{ letterSpacing: "-0.5px" }}>
      Chat Room
    </Typography>
    <Box sx={{ width: 40 }} /> {/* 밸런스를 위한 빈 박스 */}
  </Box>

  {/* 메시지 영역 */}
  <ChatMessage receivedMessages={receivedMessages} userId={userId} />

  {/* 입력 영역 - 그림자 및 플로팅 느낌 */}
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
      variant="standard" // PC용은 스탠다드가 깔끔함
      InputProps={{ disableUnderline: true }} // 밑줄 제거
      value={inputMessage}
      onChange={(e) => setInputMessage(e.target.value)}
      onKeyPress={(e) => e.key === "Enter" && sendMessage()}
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
        '&:hover': { bgcolor: "#1565c0" }
      }}
    >
      <SendIcon />
    </Button>
  </Box>
</Box>
  );
}

export default ChatPage;
