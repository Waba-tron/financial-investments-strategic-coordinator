"use client";

import type { ApiFailure } from "@/lib/apiError";
import { Alert, AlertTitle, Box, Button, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/navigation";


export default function ChatLoadFailure({ failure }: { failure: ApiFailure }) {
  const router = useRouter();

  return (
    <Box sx={{ maxWidth: 560, mx: "auto", py: 6 }}>
      <Typography variant="h5" gutterBottom>
        We couldn’t load your chats
      </Typography>

      <Alert severity="error" sx={{ mb: 3 }}>
        <AlertTitle>Error</AlertTitle>
        {failure.error}
      </Alert>

      <Stack direction="row" spacing={2}>
        <Button variant="contained" onClick={() => router.refresh()}>
          Try again
        </Button>
        <Button variant="outlined" component={Link} href="/">
          Go home
        </Button>
      </Stack>
    </Box>
  );
}
