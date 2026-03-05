import { Container, Box, TextField, Button, Typography } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


function MainPage() {

  const navigate = useNavigate();
  const [ userName, setUserName ] = useState("");

  const handleClickEnter = () => {

    let nameToSend = userName.trim();

    if(!nameToSend){
      nameToSend = "익명" + String(Math.floor(Math.random() * 10000)).padStart(4, '0')
      setUserName(nameToSend);
    }

    navigate("/chat", { state: { userName: nameToSend } })
  }

  return (
    <Container maxWidth="xs">
      <Box sx={{marginTop: 8, display: "flex", flexDirection: "column", alignItems: "center", gap: 2}}>
        <Typography variant="h4" component="h1" gutterBottom>
          실시간 채팅
        </Typography>

        <TextField fullWidth label="닉네임을 입력하세요" variant="outlined" value={userName} onKeyDown={(e) => e.key === "Enter" && handleClickEnter()} onChange={(e) => setUserName(e.target.value)}/>

        <Button fullWidth variant="contained" size="large" disableElevation onClick={handleClickEnter}>
          채팅방 입장
        </Button>
      </Box>
    </Container>
  );
}

export default MainPage;
