import { useState } from "react";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "At least 6 chars"),
  confirmPassword: z.string().min(6, "At least 6 chars"),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords must match",
  path: ["confirmPassword"],
});

type Values = z.infer<typeof schema>;

export default function SignupConfirm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const { control, handleSubmit, reset } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "", confirmPassword: "" },
  });

  const onSubmit: SubmitHandler<Values> = (d) => {
    console.log("Registered:", d);
    setIsSuccess(true);
    reset(); // Clear form on success
    setTimeout(() => setIsSuccess(false), 3000);
  };

  const handleTogglePassword = () => setShowPassword(!showPassword);

  return (
    <Box 
      component="form" 
      onSubmit={handleSubmit(onSubmit)} 
      sx={{ 
        display: "grid", 
        gap: 3, 
        maxWidth: 420, 
        p: 3, 
        border: "1px solid #e0e0e0", 
        borderRadius: 2,
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
      }}
    >
      <Typography variant="h5" component="h2" mb={1}>
        Create an Account
      </Typography>
      
      {isSuccess && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Account created successfully!
        </Alert>
      )}

      {(["email","password","confirmPassword"] as const).map((name) => {
        const isPasswordField = name.includes("password");
        
        return (
          <Controller
            key={name}
            name={name}
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label={name === "confirmPassword" ? "Confirm Password" : name[0].toUpperCase()+name.slice(1)}
                type={isPasswordField ? (showPassword ? "text" : "password") : name === "email" ? "email" : "text"}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                variant="outlined"
                fullWidth
                InputProps={isPasswordField ? {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleTogglePassword}
                        edge="end"
                      >
                        <span style={{ fontSize: "0.8rem" }}>{showPassword ? "Hide" : "Show"}</span>
                      </IconButton>
                    </InputAdornment>
                  )
                } : undefined}
              />
            )}
          />
        );
      })}
      
      <Button 
        type="submit" 
        variant="contained" 
        color="primary" 
        size="large"
        sx={{ mt: 1, textTransform: "none", fontWeight: "bold" }}
      >
        Sign Up Now
      </Button>
    </Box>
  );
}
