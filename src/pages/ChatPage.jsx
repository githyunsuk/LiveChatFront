import { Box, Typography, IconButton } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import { useState, useEffect } from "react";
import { Client } from "@stomp/stompjs";
import { useLocation, useNavigate } from "react-router-dom";
import ChatMessage from "../components/ChatMessage";
import InputMessage from "../components/InputMessage";
import axios from "axios";

function ChatPage() {
  const [stompClient, setStompClient] = useState(null);
  const [receivedMessages, setReceivedMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");

  const [userId] = useState(() => {
    const saveId = localStorage.getItem("userId");
    if (saveId) return saveId;

    const newId = "user_" + crypto.randomUUID();
    localStorage.setItem("userId", newId);
    return newId;
  });

  const location = useLocation();
  const navigate = useNavigate();
  const userName = location.state?.userName;

  // 채팅방 연결 및 초기화
  useEffect(() => {
    let client = null;

    const initChat = async () => {
      try {
        // 1. API 호출 (유저 등록 및 과거 내역 조회)
        const response = await axios.post("/api/chat/enter", {
          userId: userId,
          userName: userName,
          roomId: 1,
        });

        console.log("서버 응답 데이터:", response.data);

        // 2. STOMP 클라이언트 설정
        client = new Client({
          brokerURL: "ws://localhost:8080/ws",
          onConnect: () => {
            console.log("웹소켓 연결 성공");
            setStompClient(client);

            client.subscribe("/sub/messages", (message) => {
              setReceivedMessages((prev) => [
                ...prev,
                JSON.parse(message.body),
              ]);
            });
          },
        });

        client.activate();
      } catch (error) {
        console.error("채팅 초기화 에러:", error);
        alert("서버 연결에 실패했습니다.");
      }
    };

    initChat();

    // Cleanup: 페이지를 나갈 때 연결 종료
    return () => {
      if (client) client.deactivate();
      sessionStorage.removeItem("hasEntered");
    };
  }, [userId, userName]);

  // 메시지 전송 함수
  const sendMessage = () => {
    if (stompClient && stompClient.connected && inputMessage.trim()) {
      const chatMessage = {
        userId: userId,
        userName: userName,
        content: inputMessage,
        messageType: "TEXT",
        sentTime: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }),
      };
      stompClient.publish({
        destination: "/pub/send",
        body: JSON.stringify(chatMessage),
      });
      setInputMessage("");
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "85vh",
        maxWidth: "800px",
        margin: "40px auto",
        boxShadow: "0px 20px 50px rgba(0,0,0,0.15)",
        borderRadius: "20px",
        overflow: "hidden",
        bgcolor: "#ffffff",
        border: "1px solid #e0e0e0",
      }}
    >
      <Box
        sx={{
          p: "20px 24px",
          bgcolor: "#ffffff",
          color: "#333",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #f0f0f0",
          position: "relative",
        }}
      >
        <IconButton
          onClick={() => navigate(-1)}
          size="small"
          sx={{ color: "#1976d2" }}
        >
          <ArrowBackIosNewIcon fontSize="small" />
        </IconButton>
        <Typography
          variant="h6"
          fontWeight="800"
          sx={{ letterSpacing: "-0.5px" }}
        >
          Chat Room
        </Typography>
        <Box sx={{ width: 40 }} />
      </Box>

      <ChatMessage receivedMessages={receivedMessages} userId={userId} />

      <InputMessage
        sendMessage={sendMessage}
        setInputMessage={setInputMessage}
        inputMessage={inputMessage}
      />
    </Box>
  );
}

export default ChatPage;
