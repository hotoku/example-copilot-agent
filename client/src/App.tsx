import React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import NavBar from "./components/NavBar.js";
import UsersList from "./components/UsersList.js";

const App: React.FC = () => {
  return (
    <Box>
      <NavBar />
      <Container sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          User Dashboard
        </Typography>
        <UsersList />
      </Container>
    </Box>
  );
};

export default App;
