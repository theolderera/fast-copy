import React, { useState } from "react";
import {
  TextField,
  Button,
  Box,
  Typography,
  Container,
  ThemeProvider,
  createTheme,
} from "@mui/material";
import iconGoogle from "../assets/iconGoogle.svg";
import { useNavigate } from "react-router-dom";
import { apiAuth } from "../services/apiAuth";
import { sileo } from "sileo";

const theme = createTheme({
  palette: {
    primary: {
      main: "#DB4444",
    },
  },
});

const SignUp = () => {
  const navigate = useNavigate();

  const [userName, setUserName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    sileo.promise(
      apiAuth.register({
        userName,
        phoneNumber,
        email,
        password,
        confirmPassword,
      }),
      {
        loading: { title: "Creating your account..." },
        success: (res: any) => {
          setLoading(false);
          if (res?.statusCode === 200) {
            navigate("/loginin");
            return {
              title: "Registration Successful!",
              description: "You can now log in to your account.",
            };
          }
          throw new Error(res?.errors?.[0] || "Registration Failed");
        },
        error: (err: any) => {
          setLoading(false);
          return {
            title: "Registration Error",
            description:
              err?.response?.data?.errors?.[0] ||
              err?.message ||
              "An error occurred",
          };
        },
      },
    );
  };

  return (
    <ThemeProvider theme={theme}>
      <Container
        maxWidth="sm"
        sx={{
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          py: 8,
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 450 }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 600, mb: 1, color: "#1A1A1A" }}
          >
            Create an account
          </Typography>
          <Typography variant="body1" sx={{ color: "#777777", mb: 5 }}>
            Enter your details below
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <TextField
              label="Full Name"
              variant="outlined"
              fullWidth
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "4px" } }}
            />
            <TextField
              label="Phone Number"
              variant="outlined"
              fullWidth
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "4px" } }}
            />
            <TextField
              label="Email Address"
              variant="outlined"
              fullWidth
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "4px" } }}
            />
            <TextField
              label="Password"
              type="password"
              variant="outlined"
              fullWidth
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "4px" } }}
            />
            <TextField
              label="Confirm Password"
              type="password"
              variant="outlined"
              fullWidth
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "4px" } }}
            />

            <Button
              variant="contained"
              fullWidth
              disabled={loading}
              onClick={handleRegister}
              sx={{
                mt: 2,
                height: 56,
                backgroundColor: "#DB4444",
                "&:hover": { backgroundColor: "#c93c3c" },
                textTransform: "none",
                fontSize: 16,
                fontWeight: 500,
              }}
            >
              Create Account
            </Button>

            <Button
              variant="outlined"
              fullWidth
              startIcon={
                <img
                  src={iconGoogle}
                  alt="Google Icon"
                  style={{ width: 20, height: 20 }}
                />
              }
              sx={{
                height: 56,
                borderColor: "rgba(0,0,0,0.23)",
                color: "#1A1A1A",
                textTransform: "none",
                fontSize: 16,
                fontWeight: 400,
                "&:hover": {
                  borderColor: "rgba(0,0,0,0.5)",
                  backgroundColor: "transparent",
                },
              }}
            >
              Sign up with Google
            </Button>
          </Box>

          <Box
            sx={{ mt: 4, display: "flex", justifyContent: "center", gap: 1 }}
          >
            <Typography variant="body2" sx={{ color: "#777777" }}>
              Already have account?
            </Typography>
            <Typography
              variant="body2"
              onClick={() => navigate("/loginin")}
              sx={{
                color: "#1A1A1A",
                fontWeight: 500,
                textDecoration: "underline",
                cursor: "pointer",
                "&:hover": { color: "#DB4444" },
              }}
            >
              Log in
            </Typography>
          </Box>
        </Box>
      </Container>
    </ThemeProvider>
  );
};

export default SignUp;
