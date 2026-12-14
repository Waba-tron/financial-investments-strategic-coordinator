"use client";

import { Alert, AlertTitle, Box, Button, Stack, Typography } from "@mui/material";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {

  return (
    <Box sx={{ maxWidth: 560, mx: "auto", py: 6 }}>
      <Typography variant="h4" gutterBottom>
        Something went wrong
      </Typography>

      <Alert severity="error" sx={{ mb: 3 }}>
        <AlertTitle>Error</AlertTitle>
        An unexpected error occurred. Please try again.
        {process.env.NODE_ENV === "development" && error.message && (
          <Typography variant="caption" component="div" sx={{ mt: 1, fontFamily: "monospace" }}>
            {error.message}
          </Typography>
        )}
        {error.digest && (
          <Typography variant="caption" component="div" sx={{ mt: 1, opacity: 0.7 }}>
            Reference: {error.digest}
          </Typography>
        )}
      </Alert>

      <Stack direction="row" spacing={2}>
        <Button variant="contained" onClick={reset}>
          Try again
        </Button>
        <Button variant="outlined" component={Link} href="/">
          Go home
        </Button>
      </Stack>
    </Box>
  );
}
