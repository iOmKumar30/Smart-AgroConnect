import {
  alpha,
  Card,
  CardContent,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  useTheme,
} from "@mui/material";

const statusColor = (theme, status) => {
  const soft = (c, a) => alpha(c, a);
  switch (status) {
    case "Settled":
    case "Completed":
      return {
        bg: soft(theme.palette.success.main, 0.12),
        fg: theme.palette.success.main,
      };
    case "Processing":
      return {
        bg: soft(theme.palette.info.main, 0.12),
        fg: theme.palette.info.main,
      };
    case "Failed":
      return {
        bg: soft(theme.palette.error.main, 0.12),
        fg: theme.palette.error.main,
      };
    default:
      return {
        bg: soft(theme.palette.text.primary, 0.08),
        fg: theme.palette.text.primary,
      };
  }
};

export default function TransactionsTable({ rows = [] }) {
  const theme = useTheme();
  const fmt = (n) =>
    n < 0
      ? "- ₹" + Math.abs(n).toLocaleString("en-IN")
      : "₹" + n.toLocaleString("en-IN");

  return (
    <Card
      elevation={0}
      sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}` }}
    >
      <CardContent sx={{ p: 2.25 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1 }}>
          Recent transactions
        </Typography>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Counterparty</TableCell>
              <TableCell>Method</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Amount</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((r) => {
              const sc = statusColor(theme, r.status);
              return (
                <TableRow key={r.id} hover>
                  <TableCell>{new Date(r.date).toLocaleString()}</TableCell>
                  <TableCell>{r.type}</TableCell>
                  <TableCell>{r.counterparty}</TableCell>
                  <TableCell>{r.method}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={r.status}
                      sx={{ bgcolor: sc.bg, color: sc.fg, fontWeight: 700 }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Typography
                      sx={{
                        color: r.amount < 0 ? "error.main" : "success.main",
                        fontWeight: 800,
                      }}
                    >
                      {fmt(r.amount)}
                    </Typography>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
    