import {
  PictureAsPdf as PdfIcon,
  ReceiptLong as ReceiptIcon,
} from "@mui/icons-material";
import {
  alpha,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";

export default function InvoiceCard({ invoice }) {
  const theme = useTheme();
  const soft = (c, a) => alpha(c, a);

  const isPaid = invoice.status === "Paid";
  const statusColor = isPaid ? "success" : "warning";

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: `1px solid ${theme.palette.divider}`,
        background: `linear-gradient(180deg, ${soft(
          theme.palette.background.paper,
          1
        )}, ${soft(theme.palette.background.default, 0.6)})`,
      }}
    >
      <CardContent sx={{ p: 2 }}>
        <Stack direction="row" alignItems="center" spacing={1}>
          <ReceiptIcon color="action" />
          <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
            {invoice.id}
          </Typography>
          <Chip size="small" color={statusColor} label={invoice.status} />
        </Stack>

        <Typography variant="body2" sx={{ mt: 1, color: "text.secondary" }}>
          Customer: {invoice.customer}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          Date: {invoice.date} · Due: {invoice.due}
        </Typography>

        <Typography variant="h6" sx={{ mt: 1, fontWeight: 800 }}>
          ₹ {invoice.amount.toLocaleString("en-IN")}
        </Typography>
      </CardContent>

      <CardActions sx={{ p: 2, pt: 0, justifyContent: "space-between" }}>
        <Button
          size="small"
          variant="contained"
          color={isPaid ? "success" : "warning"}
        >
          {isPaid ? "View receipt" : "Send reminder"}
        </Button>
        <Tooltip title="Download PDF">
          <IconButton size="small" component="a" href={invoice.pdfUrl}>
            <PdfIcon />
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
}
