import React, { useState } from "react";
import { TextField, Button, Box, Typography, Container, ThemeProvider, createTheme, IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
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

const LoginIn = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    sileo.promise(
      apiAuth.login({
        userName: email,
        password,
      }),
      {
        loading: { title: "Logging in..." },
        success: (res: any) => {
          setLoading(false);
          if (res?.statusCode === 200) {
            navigate("/");
            return { title: "Login Successful!", description: "Welcome back to Exclusive!" };
          }
          throw new Error(res?.errors?.[0] || "Login Failed");
        },
        error: (err: any) => {
          setLoading(false);
          return {
            title: "Error",
            description: err?.response?.data?.errors?.[0] || err?.message || "An error occurred",
          };
        },
      }
    );
  };

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="sm" sx={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", py: 8 }}>
        <Box sx={{ width: "100%", maxWidth: 450 }}>
          <Typography variant="h4" sx={{ fontWeight: 600, mb: 1, color: "#1A1A1A" }}>
            Log in to Exclusive
          </Typography>
          <Typography variant="body1" sx={{ color: "#777777", mb: 5 }}>
            Enter your details below
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <TextField
              label="Email or Phone Number"
              variant="outlined"
              fullWidth
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "4px" } }}
            />
            <TextField
              label="Password"
              type={showPassword ? "text" : "password"}
              variant="outlined"
              fullWidth
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "4px" } }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      sx={{ cursor: "pointer" }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 1 }}>
              <Button
                variant="contained"
                disabled={loading}
                onClick={handleLogin}
                sx={{
                  width: 143,
                  height: 56,
                  backgroundColor: "#DB4444",
                  "&:hover": { backgroundColor: "#c93c3c" },
                  textTransform: "none",
                  fontSize: 16,
                  fontWeight: 500
                }}
              >
                Log In
              </Button>
              <Typography
                variant="body2"
                sx={{ color: "#DB4444", cursor: "pointer", "&:hover": { color: "#c93c3c" } }}
              >
                Forget Password?
              </Typography>
            </Box>
          </Box>

          <Box sx={{ mt: 5, display: "flex", justifyContent: "center", gap: 1 }}>
            <Typography variant="body2" sx={{ color: "#777777" }}>
              New to Exclusive?
            </Typography>
            <Typography
              variant="body2"
              onClick={() => navigate("/signup")}
              sx={{
                color: "#1A1A1A",
                fontWeight: 500,
                textDecoration: "underline",
                cursor: "pointer",
                "&:hover": { color: "#DB4444" }
              }}
            >
              Create account
            </Typography>
          </Box>
        </Box>
      </Container>
    </ThemeProvider>
  );
};

export default LoginIn;
