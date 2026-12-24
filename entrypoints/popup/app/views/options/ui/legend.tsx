import { Box, Paper, Stack, Typography } from "@mui/material";

export function Legend() {
  return (
    <Paper sx={{ p: 2, mb: 2, mt: -2 }}>
      <Typography variant="subtitle2" color="text.secondary">
        Legend
      </Typography>

      <Stack direction="row" spacing={1} sx={{ mt: 1, alignItems: "center" }}>
        <Box
          component="span"
          sx={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            bgcolor: "success.main",
          }}
        />
        <Typography variant="body2">Cached language pack</Typography>
      </Stack>
      <Stack direction="row" spacing={1} sx={{ mt: 1, alignItems: "center" }}>
        <Box
          component="span"
          sx={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            bgcolor: "rgba(255, 255, 255, 0.5)",
          }}
        />
        <Typography variant="body2">Selected language pack</Typography>
      </Stack>
    </Paper>
  );
}
