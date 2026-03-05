import { Box, List, ListItem, Paper, Typography } from "@mui/material";
import { useEffect, useRef } from "react";

function ChatMessage({ receivedMessages, userId }) {
  const messageEndRef = useRef(null);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [receivedMessages]);

  return (
    <Box
      sx={{
        flexGrow: 1,
        overflowY: "auto",
        p: 4,
        bgcolor: "#fbfcfd",
        backgroundImage: "radial-gradient(#e5e7eb 0.5px, transparent 0.5px)",
        backgroundSize: "20px 20px",
      }}
    >
      <List sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {receivedMessages.map((message, idx) => {
          // 1. 시스템 메시지(입장/퇴장)인 경우의 디자인
          if (message.messageType === "SYSTEM") {
            return (
              <Box
                key={idx}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  my: 2,
                  width: "100%",
                }}
              >
                <Box
                  sx={{
                    bgcolor: "rgba(0, 0, 0, 0.04)", // 아주 연한 회색 배경
                    px: 3,
                    py: 0.6,
                    borderRadius: "20px",
                    border: "1px solid rgba(0, 0, 0, 0.05)",
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#888",
                      fontSize: "0.75rem",
                      fontWeight: 500,
                      letterSpacing: "-0.3px",
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5
                    }}
                  >
                    <Box component="span" sx={{ width: 20, height: "1px", bgcolor: "#ddd" }} />
                    {message.content}
                    <Box component="span" sx={{ width: 20, height: "1px", bgcolor: "#ddd" }} />
                  </Typography>
                </Box>
              </Box>
            );
          }

          // 2. 일반 채팅 메시지인 경우의 디자인
          const isMe = message.userId === userId;
          return (
            <ListItem
              key={idx}
              disablePadding
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: isMe ? "flex-end" : "flex-start",
                mb: 1,
              }}
            >
              <Typography
                variant="caption"
                sx={{ mb: 0.5, px: 1, color: "#666", fontWeight: 700 }}
              >
                {message.userName}
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: isMe ? "row-reverse" : "row",
                  alignItems: "flex-end",
                  gap: 0.5,
                  maxWidth: "85%",
                }}
              >
                <Paper
                  elevation={isMe ? 2 : 0}
                  sx={{
                    p: "10px 16px",
                    bgcolor: isMe ? "#1976d2" : "#ffffff",
                    color: isMe ? "#ffffff" : "#333333",
                    borderRadius: isMe
                      ? "18px 18px 4px 18px"
                      : "18px 18px 18px 4px",
                    border: isMe ? "none" : "1px solid #eef0f2",
                  }}
                >
                  <Typography variant="body2" sx={{ fontSize: "0.95rem" }}>
                    {message.content}
                  </Typography>
                </Paper>

                <Typography
                  variant="caption"
                  sx={{
                    fontSize: "0.65rem",
                    color: "#999",
                    mb: 0.2,
                    whiteSpace: "nowrap",
                  }}
                >
                  {message.sentTime}
                </Typography>
              </Box>
            </ListItem>
          );
        })}
        <div ref={messageEndRef} />
      </List>
    </Box>
  );
}

export default ChatMessage;