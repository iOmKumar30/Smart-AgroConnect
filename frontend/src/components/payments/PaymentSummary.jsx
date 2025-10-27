import {
  ArrowDownward,
  ArrowUpward,
  Replay,
  Wallet,
} from "@mui/icons-material";
import {
  alpha,
  Box,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";

export default function PaymentSummary({ balance, monthly }) {
  const theme = useTheme();
  const soft = (c, a) => alpha(c, a);

  const fmt = (n) => n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: `1px solid ${theme.palette.divider}`,
        background: `linear-gradient(180deg, ${soft(
          theme.palette.success.light,
          0.08
        )}, ${soft(theme.palette.background.paper, 1)})`,
      }}
    >
      <CardContent sx={{ p: 2.25 }}>
        <Stack
          direction="row"
          alignItems="center"
          spacing={1.25}
          sx={{ mb: 1 }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 38,
              height: 38,
              borderRadius: 2,
              bgcolor: soft(theme.palette.success.main, 0.12),
              color: theme.palette.success.main,
            }}
          >
            <Wallet fontSize="small" />
          </Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
            Wallet overview
          </Typography>
          <Chip
            size="small"
            variant="outlined"
            color="success"
            label="Real-time"
          />
        </Stack>

        <Typography variant="h4" sx={{ fontWeight: 800, lineHeight: 1 }}>
          {balance.currency} {fmt(balance.available)}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", mb: 1.5 }}>
          Available balance · On hold {balance.currency} {fmt(balance.onHold)}
        </Typography>

        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
          <Chip
            size="small"
            icon={<ArrowDownward sx={{ color: "success.main !important" }} />}
            label={`Inflow ${balance.currency} ${fmt(monthly.inflow)}`}
            sx={{ bgcolor: soft(theme.palette.success.main, 0.1) }}
          />
          <Chip
            size="small"
            icon={<ArrowUpward sx={{ color: "error.main !important" }} />}
            label={`Outflow ${balance.currency} ${fmt(monthly.outflow)}`}
            sx={{ bgcolor: soft(theme.palette.error.main, 0.08) }}
          />
          <Chip
            size="small"
            label={`${monthly.growthPct}% growth`}
            sx={{ bgcolor: soft(theme.palette.info.main, 0.08) }}
          />
        </Stack>

        <Typography variant="caption" sx={{ color: "text.secondary" }}>
          {monthly.targetLabel}
        </Typography>
        <LinearProgress
          variant="determinate"
          value={monthly.completion}
          sx={{
            height: 10,
            borderRadius: 6,
            my: 0.75,
            bgcolor: soft(theme.palette.success.main, 0.12),
            "& .MuiLinearProgress-bar": {
              bgcolor: theme.palette.success.main,
              borderRadius: 6,
            },
          }}
        />
        <Typography variant="caption" sx={{ color: "text.secondary" }}>
          {monthly.completion}% reached
        </Typography>

        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
          <Tooltip
            title={`Last payout: ${new Date(
              balance.lastPayout
            ).toLocaleString()}`}
          >
            <Chip
              size="small"
              icon={<Replay />}
              label="Last payout"
              variant="outlined"
            />
          </Tooltip>
          <Tooltip
            title={`Next payout ETA: ${new Date(
              balance.nextPayoutEta
            ).toLocaleString()}`}
          >
            <Chip size="small" label="Next payout ETA" variant="outlined" />
          </Tooltip>
        </Stack>
      </CardContent>
    </Card>
  );
}
