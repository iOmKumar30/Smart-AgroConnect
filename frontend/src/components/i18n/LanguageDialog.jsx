import { Check, Close, Language as LanguageIcon } from "@mui/icons-material";
import {
  alpha,
  Avatar,
  Box,
  Chip,
  Dialog,
  DialogContent,
  IconButton,
  InputAdornment,
  List,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../../context/LanguageContext";

const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "hi", name: "हिन्दी (Hindi)" },
  { code: "bn", name: "বাংলা (Bengali)" },
  { code: "ta", name: "தமிழ் (Tamil)" },
  { code: "te", name: "తెలుగు (Telugu)" },
  { code: "mr", name: "मराठी (Marathi)" },
  { code: "gu", name: "ગુજરાતી (Gujarati)" },
  { code: "kn", name: "ಕನ್ನಡ (Kannada)" },
  { code: "ml", name: "മലയാളം (Malayalam)" },
  { code: "pa", name: "ਪੰਜਾਬੀ (Punjabi)" },
  { code: "or", name: "ଓଡ଼ିଆ (Odia)" },
];

export default function LanguageDialog({ open, onClose }) {
  const { t } = useTranslation();
  const { lang, changeLanguage } = useLanguage();
  const [q, setQ] = React.useState("");

  const filtered = React.useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return LANGUAGES;
    return LANGUAGES.filter(
      (l) => l.name.toLowerCase().includes(needle) || l.code.includes(needle)
    );
  }, [q]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: "hidden",
          background: (theme) =>
            `linear-gradient(180deg, ${alpha(
              theme.palette.success.light,
              0.1
            )}, ${alpha(theme.palette.background.paper, 1)})`,
        },
      }}
    >
      <Box
        sx={{
          p: 2,
          pb: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          <Avatar
            variant="rounded"
            sx={{ bgcolor: "success.main", color: "common.white" }}
          >
            <LanguageIcon />
          </Avatar>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
              {t("language.title")}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              {t("language.subtitle")}
            </Typography>
          </Box>
        </Stack>
        <IconButton onClick={onClose} size="small">
          <Close />
        </IconButton>
      </Box>

      <DialogContent sx={{ pt: 1.5 }}>
        <TextField
          size="small"
          fullWidth
          placeholder={t("language.search")}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LanguageIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 1 }}
        />

        <List dense sx={{ maxHeight: 320, overflowY: "auto" }}>
          {filtered.map((l) => {
            const selected = lang === l.code;
            return (
              <ListItemButton
                key={l.code}
                selected={selected}
                onClick={async () => {
                  await changeLanguage(l.code);
                  onClose?.();
                }}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  "&.Mui-selected": {
                    bgcolor: (theme) => alpha(theme.palette.success.main, 0.1),
                  },
                }}
              >
                <ListItemAvatar>
                  <Avatar
                    sx={{
                      bgcolor: "success.light",
                      color: "success.contrastText",
                    }}
                  >
                    {l.code.toUpperCase()}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Typography sx={{ fontWeight: 700 }}>{l.name}</Typography>
                  }
                  secondary={
                    <Typography
                      variant="caption"
                      sx={{ color: "text.secondary" }}
                    >
                      {l.code}
                    </Typography>
                  }
                />
                {selected && (
                  <Chip
                    size="small"
                    color="success"
                    icon={<Check />}
                    label={t("language.selected")}
                  />
                )}
              </ListItemButton>
            );
          })}
        </List>
      </DialogContent>
    </Dialog>
  );
}
