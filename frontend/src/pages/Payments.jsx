import {
  Add as AddIcon,
  ArrowUpward,
  Download as DownloadIcon,
  MoreHoriz as MoreIcon,
  QrCode2 as QrIcon,
  TrendingUp as TrendingUpIcon,
  Wallet as WalletIcon,
} from "@mui/icons-material";
import {
  alpha,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import InvoiceCard from "../components/payments/InvoiceCard";
import PaymentMethods from "../components/payments/PaymentMethods";
import PaymentSummary from "../components/payments/PaymentSummary";
import TransactionsTable from "../components/payments/TransactionsTable";

const MotionBox = motion.create(Box);
const MotionCard = motion.create(Card);

// Hardcoded data — replace with API responses later
const paymentsData = {
  balance: {
    currency: "₹",
    available: 48250.75,
    onHold: 3500.0,
    lastPayout: "2025-10-24T09:10:00Z",
    nextPayoutEta: "2025-10-29T18:00:00Z",
  },
  monthlyStats: {
    inflow: 87420.5,
    outflow: 35620.0,
    growthPct: 12.4,
    completion: 72, // % of monthly target
    targetLabel: "Monthly Target",
  },
  quickActions: [
    { label: "Receive", icon: <QrIcon />, color: "success" },
    { label: "Send", icon: <ArrowUpward />, color: "primary" },
    { label: "Payout", icon: <TrendingUpIcon />, color: "secondary" },
    { label: "Export", icon: <DownloadIcon />, color: "info" },
  ],
  methods: [
    {
      id: "mtd1",
      type: "UPI",
      last4: "ybl",
      label: "agro@ybl",
      primary: true,
      brandLogo: "/upi.svg",
    },
    {
      id: "mtd2",
      type: "Card",
      last4: "0924",
      label: "HDFC ••0924",
      brandLogo: "/visa.svg",
    },
    {
      id: "mtd3",
      type: "Bank",
      last4: "6431",
      label: "SBI ••6431",
      brandLogo: "/bank.svg",
    },
  ],
  transactions: [
    {
      id: "tx_101",
      date: "2025-10-25T11:42:00Z",
      type: "Incoming",
      counterparty: "Farm Supply Co.",
      method: "UPI",
      status: "Settled",
      amount: 12650,
    },
    {
      id: "tx_102",
      date: "2025-10-24T18:20:00Z",
      type: "Payout",
      counterparty: "Primary Bank",
      method: "NEFT",
      status: "Processing",
      amount: -18000,
    },
    {
      id: "tx_103",
      date: "2025-10-24T09:05:00Z",
      type: "Incoming",
      counterparty: "Local Market",
      method: "Card",
      status: "Settled",
      amount: 2450,
    },
    {
      id: "tx_104",
      date: "2025-10-22T15:40:00Z",
      type: "Refund",
      counterparty: "Agro Parts",
      method: "UPI",
      status: "Completed",
      amount: 650,
    },
  ],
  invoices: [
    {
      id: "inv_9001",
      date: "2025-10-21",
      customer: "Kisan Traders",
      due: "2025-10-28",
      amount: 18250,
      status: "Due",
      pdfUrl: "#",
    },
    {
      id: "inv_9002",
      date: "2025-10-18",
      customer: "GreenHub Retail",
      due: "2025-10-25",
      amount: 12450,
      status: "Paid",
      pdfUrl: "#",
    },
  ],
};

export default function Payments() {
  const theme = useTheme();
  const soft = (c, a) => alpha(c, a);
  const emeraldStart = "#064e3b";
  const emeraldEnd = "#047857";

  return (
    <Box
      sx={{
        px: { xs: 2, md: 3 },
        py: { xs: 2, md: 3 },
        maxWidth: 1400,
        mx: "auto",
      }}
    >
      {/* Header strip */}
      <MotionBox
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        sx={{
          mb: 2.5,
          borderRadius: 3,
          position: "relative",
          overflow: "hidden",
          border: `1px solid ${soft(theme.palette.common.white, 0.12)}`,
          color: "common.white",
          background: `linear-gradient(120deg, ${alpha(
            emeraldStart,
            0.95
          )} 0%, ${alpha(emeraldEnd, 0.92)} 100%)`,
          boxShadow: `0 8px 24px ${alpha(emeraldEnd, 0.35)}`,
        }}
      >
        <Box sx={{ position: "relative", p: { xs: 2, md: 3 } }}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Avatar
                sx={{
                  bgcolor: alpha("#fff", 0.12),
                  color: "common.white",
                  width: 40,
                  height: 40,
                }}
                variant="rounded"
              >
                <WalletIcon />
              </Avatar>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  textShadow: "0 1px 8px rgba(0,0,0,.25)",
                }}
              >
                Payments & Payouts
              </Typography>
              <Chip
                size="small"
                variant="outlined"
                color="success"
                label="Secure"
                sx={{ borderColor: alpha("#fff", 0.25), color: "common.white" }}
              />
            </Stack>
            <Stack direction="row" spacing={1}>
              <Button
                variant="contained"
                color="success"
                startIcon={<AddIcon />}
              >
                New Invoice
              </Button>
              <Button
                variant="outlined"
                color="inherit"
                startIcon={<DownloadIcon />}
              >
                Export
              </Button>
            </Stack>
          </Stack>
        </Box>
      </MotionBox>

      {/* Top summary row */}
      <Grid container spacing={2.25}>
        <Grid item xs={12} md={5}>
          <PaymentSummary
            balance={paymentsData.balance}
            monthly={paymentsData.monthlyStats}
          />
        </Grid>

        <Grid item xs={12} md={7}>
          <MotionCard
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            elevation={0}
            sx={{
              borderRadius: 3,
              border: `1px solid ${theme.palette.divider}`,
              background: `linear-gradient(180deg, ${alpha(
                theme.palette.background.paper,
                1
              )}, ${alpha(theme.palette.background.paper, 0.98)})`,
            }}
          >
            <CardContent sx={{ p: 2.25 }}>
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{ mb: 1.5 }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  Quick actions
                </Typography>
                <Tooltip title="More options">
                  <IconButton size="small">
                    <MoreIcon />
                  </IconButton>
                </Tooltip>
              </Stack>

              <Grid container spacing={1.5}>
                {paymentsData.quickActions.map((a) => (
                  <Grid key={a.label} item xs={6} sm={3}>
                    <Button
                      fullWidth
                      variant="outlined"
                      color={a.color}
                      startIcon={a.icon}
                      sx={{
                        textTransform: "none",
                        fontWeight: 700,
                        borderRadius: 2,
                        py: 1.25,
                      }}
                    >
                      {a.label}
                    </Button>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </MotionCard>
        </Grid>

        {/* Payment methods */}
        <Grid item xs={12} md={5}>
          <PaymentMethods methods={paymentsData.methods} />
        </Grid>

        {/* Transactions */}
        <Grid item xs={12} md={7}>
          <TransactionsTable rows={paymentsData.transactions} />
        </Grid>

        {/* Invoices */}
        <Grid item xs={12}>
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
            Invoices
          </Typography>
          <Grid container spacing={2}>
            {paymentsData.invoices.map((inv) => (
              <Grid key={inv.id} item xs={12} md={6} lg={4}>
                <InvoiceCard invoice={inv} />
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
