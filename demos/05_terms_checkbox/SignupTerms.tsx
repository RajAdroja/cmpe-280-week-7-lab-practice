import { useState } from "react";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import TextField from "@mui/material/TextField";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import FormHelperText from "@mui/material/FormHelperText";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import Paper from "@mui/material/Paper";

const schema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  terms: z.literal(true, { errorMap: () => ({ message: "You must accept the Terms of Service to continue" }) }),
});

type Values = z.infer<typeof schema>;

export default function SignupTerms() {
  const [isSuccess, setIsSuccess] = useState(false);
  
  const { control, handleSubmit, watch, reset } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "", terms: false },
  });

  const onSubmit: SubmitHandler<Values> = (d) => {
    console.log("Registered with terms:", d);
    setIsSuccess(true);
    reset(); // Clear form on success
    setTimeout(() => setIsSuccess(false), 4000);
  };
  
  const termsChecked = watch("terms");

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 450, mx: "auto", mt: 4, borderRadius: 2 }}>
      <Typography variant="h5" component="h2" mb={1} fontWeight="bold" color="primary">
        Join Our Platform
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Please fill out the form below to create your account.
      </Typography>
      
      {isSuccess && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Welcome aboard! Your account has been created successfully.
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: "grid", gap: 3 }}>
        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <TextField 
              {...field} 
              label="Email Address" 
              variant="outlined"
              error={!!fieldState.error} 
              helperText={fieldState.error?.message} 
              fullWidth
            />
          )}
        />
        
        <Controller
          name="password"
          control={control}
          render={({ field, fieldState }) => (
            <TextField 
              {...field} 
              type="password" 
              label="Password" 
              variant="outlined"
              error={!!fieldState.error} 
              helperText={fieldState.error?.message} 
              fullWidth
            />
          )}
        />

        <Box sx={{ p: 1.5, bgcolor: "background.default", borderRadius: 1, border: "1px solid", borderColor: "divider" }}>
          <Controller
            name="terms"
            control={control}
            render={({ field, fieldState }) => (
              <Box>
                <FormControlLabel 
                  control={
                    <Checkbox 
                      {...field} 
                      checked={!!field.value} 
                      color="primary"
                    />
                  } 
                  label={
                    <Typography variant="body2">
                      I have read and agree to the <a href="#" style={{ color: "#1976d2" }}>Terms of Service</a> and <a href="#" style={{ color: "#1976d2" }}>Privacy Policy</a>
                    </Typography>
                  } 
                />
                {!!fieldState.error && (
                  <FormHelperText error sx={{ ml: 4 }}>
                    {fieldState.error.message}
                  </FormHelperText>
                )}
              </Box>
            )}
          />
        </Box>
        
        <Button 
          type="submit" 
          variant="contained" 
          color="primary"
          size="large"
          disabled={!termsChecked}
          sx={{ 
            mt: 2, 
            py: 1.5,
            fontWeight: "bold",
            transition: "all 0.2s",
            "&:not(:disabled):hover": {
              transform: "translateY(-2px)",
              boxShadow: 4
            }
          }}
        >
          Create Account
        </Button>
      </Box>
    </Paper>
  );
}
