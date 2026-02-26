import { Box, List, ListItem, Paper, Typography } from "@mui/material";
import { useEffect, useRef } from "react";

function ChatMessage( {receivedMessages, userId}) {

  const messageEndRef = useRef(null);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({behavior:"smooth"});
  }, [receivedMessages])

  return (
    <Box sx={{ 
  flexGrow: 1, 
  overflowY: "auto", 
  p: 4, 
  bgcolor: "#fbfcfd", // 아주 연한 블루 그레이 배경
  backgroundImage: "radial-gradient(#e5e7eb 0.5px, transparent 0.5px)", // 미세한 도트 패턴
  backgroundSize: "20px 20px"
}}>
  <List sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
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
            transition: "all 0.3s ease" // 부드러운 등장
          }}
        >
          {/* 유저 이름 - 좀 더 작고 세련되게 */}
          {!isMe && (
            <Typography variant="caption" sx={{ mb: 0.5, ml: 1, color: "#666", fontWeight: 700 }}>
              {message.userName}
            </Typography>
          )}

          <Paper
            elevation={isMe ? 2 : 0} // 내 메시지에만 살짝 그림자
            sx={{
              p: "12px 18px",
              bgcolor: isMe ? "#1976d2" : "#ffffff", // 내꺼 블루, 상대방 화이트
              color: isMe ? "#ffffff" : "#333333",
              borderRadius: isMe ? "20px 20px 4px 20px" : "20px 20px 20px 4px",
              maxWidth: "70%",
              border: isMe ? "none" : "1px solid #eef0f2",
              boxShadow: isMe 
                ? "0 4px 15px rgba(25,118,210,0.2)" 
                : "0 2px 5px rgba(0,0,0,0.02)",
            }}
          >
            <Typography variant="body2" sx={{ lineHeight: 1.6, fontSize: "0.95rem" }}>
              {message.content}
            </Typography>
          </Paper>
        </ListItem>
      );
    })}
    <div ref={messageEndRef} />
  </List>
</Box>
  );
}

export default ChatMessage;
