import { Add, Edit, Payment, Star } from "@mui/icons-material";
import {
  alpha,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";

export default function PaymentMethods({ methods = [] }) {
  const theme = useTheme();
  const soft = (c, a) => alpha(c, a);

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: `1px solid ${theme.palette.divider}`,
        background: `linear-gradient(180deg, ${soft(
          theme.palette.info.light,
          0.06
        )}, ${soft(theme.palette.background.paper, 1)})`,
      }}
    >
      <CardContent sx={{ p: 2.25 }}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ mb: 1.25 }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
            Saved payment methods
          </Typography>
          <Button size="small" startIcon={<Add />} variant="outlined">
            Add method
          </Button>
        </Stack>

        <Stack spacing={1.25}>
          {methods.map((m) => (
            <Stack
              key={m.id}
              direction="row"
              alignItems="center"
              spacing={1.25}
              sx={{
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 2,
                p: 1,
                bgcolor: soft(theme.palette.background.default, 0.6),
              }}
            >
              <Avatar
                variant="rounded"
                sx={{ width: 40, height: 40, bgcolor: soft("#000", 0.06) }}
              >
                <Payment fontSize="small" />
              </Avatar>
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="body1" sx={{ fontWeight: 700 }}>
                  {m.label}
                </Typography>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  {m.type} ••{m.last4}
                </Typography>
              </Box>
              {m.primary && (
                <Chip
                  size="small"
                  color="success"
                  icon={<Star />}
                  label="Primary"
                />
              )}
              <Tooltip title="Edit">
                <IconButton size="small">
                  <Edit fontSize="small" />
                </IconButton>
              </Tooltip>
            </Stack>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}
    