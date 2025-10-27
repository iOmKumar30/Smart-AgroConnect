import { Close, Mic, MicOff, Send, SmartToy } from "@mui/icons-material";
import {
  alpha,
  Avatar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import React from "react";
import { useAgriChat } from "../../hooks/useAgriChat";
import { useSpeechToText } from "../../hooks/useSpeechToText";

const MotionBox = motion.create(Box);

// Explore (horizontal) + QuickAsk (chips) suggestions
const SUGGESTED_TOPICS = [
  "Soil test kaise karein?",
  "Best wheat variety for Bihar rabi?",
  "Drip vs sprinkler for tomatoes?",
  "Fall armyworm control in maize?",
  "Organic manure vs NPK?",
  "PM-Kisan & subsidy info?",
];

const QUICK_CHIPS = [
  "Paddy nursery tips (rainfed)",
  "Green gram intercropping ideas",
  "How to reduce urea safely?",
  "Best IPM for cotton pests",
  "Low-cost drip setup steps",
  "Spray schedule for tomato blight",
  "Germination issues—seed priming?",
  "Wheat irrigation schedule (rabi)",
];

export default function ChatbotDrawer({ open, onClose }) {
  const theme = useTheme();
  const { messages, thinking, send } = useAgriChat();

  // Voice (UK English for Hinglish friendliness)
  const stt = useSpeechToText({ lang: "en-GB", interim: true });

  const [input, setInput] = React.useState("");

  const handleSend = async () => {
    const q = input.trim();
    if (!q) return;
    setInput("");
    await send(q);
  };

  const handleSendFromVoice = async (text) => {
    if (!text) return;
    await send(text);
  };

  const tapSuggestion = async (q) => {
    setInput("");
    await send(q);
  };

  // When final voice transcript arrives, auto-send
  React.useEffect(() => {
    const transcript = stt.finalText?.trim();
    if (!transcript) return;
    setInput("");
    handleSendFromVoice(transcript);
  }, [stt.finalText]);

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: "100%", sm: 420, md: 460 },
          background: (t) =>
            `linear-gradient(180deg, ${t.palette.background.paper} 0%, ${t.palette.background.default} 100%)`,
          borderLeft: (t) => `1px solid ${t.palette.divider}`,
          boxShadow:
            "rgba(0,0,0,0.25) 0px 0px 1px inset, rgba(0,0,0,0.08) -8px 0px 24px",
        },
      }}
    >
      {/* Header */}
      <Box sx={{ p: 1.5, pb: 1 }}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <Avatar
              variant="rounded"
              sx={{ bgcolor: "success.main", color: "common.white" }}
            >
              <SmartToy />
            </Avatar>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                AgriSathi
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                Your agriculture learning companion
              </Typography>
            </Box>
          </Stack>
          <IconButton onClick={onClose} size="small">
            <Close />
          </IconButton>
        </Stack>
      </Box>

      {/* Explore horizontal suggestions */}
      <Box sx={{ px: 1.5, pt: 1, pb: 0.5 }}>
        <Typography
          variant="caption"
          sx={{ color: "text.secondary", display: "block", mb: 0.5 }}
        >
          Explore
        </Typography>
        <Box
          sx={{
            display: "flex",
            gap: 0.75,
            overflowX: "auto",
            pb: 0.25,
            "&::-webkit-scrollbar": { height: 6 },
            "&::-webkit-scrollbar-thumb": {
              bgcolor: (t) => alpha(t.palette.success.main, 0.25),
              borderRadius: 8,
            },
          }}
        >
          {SUGGESTED_TOPICS.map((q) => (
            <Button
              key={q}
              size="small"
              variant="contained"
              onClick={() => tapSuggestion(q)}
              sx={{
                flex: "0 0 auto",
                borderRadius: 2,
                textTransform: "none",
                lineHeight: 1.2,
                backgroundColor: (t) => alpha(t.palette.success.main, 0.16),
                color: "success.dark",
                border: "none",
                "&:hover": {
                  backgroundColor: (t) => alpha(t.palette.success.main, 0.24),
                },
              }}
            >
              {q}
            </Button>
          ))}
        </Box>
      </Box>

      <Divider />

      {/* Messages */}
      <Box
        sx={{
          p: 1.5,
          flex: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 1.25,
        }}
      >
        {messages.map((m, i) => (
          <MotionBox
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            sx={{
              alignSelf: m.role === "user" ? "flex-end" : "flex-start",
              maxWidth: "85%",
              borderRadius: 2,
              p: 1.25,
              bgcolor:
                m.role === "user"
                  ? (t) =>
                      t.palette.mode === "dark"
                        ? alpha(t.palette.primary.light, 0.25)
                        : alpha(t.palette.primary.main, 0.2)
                  : (t) =>
                      t.palette.mode === "dark"
                        ? alpha(t.palette.success.light, 0.25)
                        : alpha(t.palette.success.main, 0.18),
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
              {m.content}
            </Typography>
          </MotionBox>
        ))}

        {/* Live interim transcript hint */}
        {(stt.listening || stt.interimText) && (
          <Typography
            variant="caption"
            sx={{ color: "text.secondary", px: 1.5 }}
          >
            {stt.listening ? "Listening…" : null} {stt.interimText}
          </Typography>
        )}

        {thinking && (
          <Typography
            variant="caption"
            sx={{ color: "text.secondary", px: 1.5 }}
          >
            Thinking…
          </Typography>
        )}
      </Box>

      {/* Quick ask chips */}
      <Box sx={{ px: 1.5, pt: 0.75 }}>
        <Typography
          variant="caption"
          sx={{ color: "text.secondary", display: "block", mb: 0.5 }}
        >
          Quick ask
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
          {QUICK_CHIPS.map((q) => (
            <Button
              key={q}
              size="small"
              variant="text"
              onClick={() => tapSuggestion(q)}
              sx={{
                textTransform: "none",
                borderRadius: 999,
                px: 1.25,
                minHeight: 28,
                lineHeight: 1.1,
                bgcolor: (t) =>
                  t.palette.mode === "dark"
                    ? alpha(t.palette.success.light, 0.22)
                    : alpha(t.palette.success.main, 0.16),
                color: "success.dark",
                "&:hover": {
                  bgcolor: (t) =>
                    t.palette.mode === "dark"
                      ? alpha(t.palette.success.light, 0.3)
                      : alpha(t.palette.success.main, 0.24),
                },
              }}
            >
              {q}
            </Button>
          ))}
        </Box>
      </Box>

      {/* Composer */}
      <Box
        sx={{
          p: 1.25,
          pt: 0.75,
          borderTop: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Stack direction="row" spacing={1}>
          <TextField
            fullWidth
            size="small"
            placeholder="Type or hold mic and speak in English/Hinglish…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            // MUI v6: use slotProps.input
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    {/* Press & hold mic to record */}
                    <IconButton
                      color={stt.listening ? "error" : "default"}
                      onMouseDown={() => stt.supported && stt.start()}
                      onMouseUp={() => stt.supported && stt.stop()}
                      onMouseLeave={() => stt.supported && stt.stop()}
                      onTouchStart={() => stt.supported && stt.start()}
                      onTouchEnd={() => stt.supported && stt.stop()}
                      edge="end"
                      disabled={!stt.supported}
                      sx={{
                        mr: 0.5,
                        bgcolor: stt.listening
                          ? alpha(theme.palette.error.main, 0.12)
                          : "transparent",
                        "&:hover": {
                          bgcolor: stt.listening
                            ? alpha(theme.palette.error.main, 0.18)
                            : alpha(theme.palette.action.active, 0.06),
                        },
                      }}
                    >
                      {stt.listening ? <MicOff /> : <Mic />}
                    </IconButton>

                    <IconButton color="primary" onClick={handleSend} edge="end">
                      <Send />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
          <Button onClick={handleSend} variant="contained">
            Send
          </Button>
        </Stack>
      </Box>
    </Drawer>
  );
}
