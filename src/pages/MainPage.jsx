import { Container, Box, TextField, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";


function MainPage() {

  const navigate = useNavigate();

  return (
    <Container maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom>
          실시간 채팅
        </Typography>

        <TextField fullWidth label="닉네임을 입력하세요" variant="outlined" />

        <Button fullWidth variant="contained" size="large" disableElevation onClick={() => navigate("/chat")}>
          채팅방 입장
        </Button>
      </Box>
    </Container>
  );
}

export default MainPage;
