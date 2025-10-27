import {
  alpha,
  Box,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import React from "react";

// UI components
import LastUpdated from "../components/iot/LastUpdated";
import LegendToolbar from "../components/iot/LegendToolbar";
import NPKTrendsChart from "../components/iot/NPKTrendsChart";
import PumpActivityChart from "../components/iot/PumpActivityChart";
import SensorSummaryCards from "../components/iot/SensorSummaryCard";
import SensorTrendsChart from "../components/iot/SensorTrendsChart";
import WateringScheduleChart from "../components/iot/WateringScheduleChart";
import WeatherCard from "../components/iot/WeatherCard";

// Live MQTT hook
import useMqttIoT from "../hooks/useMqttIoT";

/* ---------------- Demo series fallback (safe to keep) ---------------- */
const now = new Date();
const hoursBack = (h) => new Date(now.getTime() - h * 3600 * 1000);
const demoSeries = Array.from({ length: 24 }, (_, i) => {
  const t = hoursBack(23 - i);
  return {
    time: t.toISOString(),
    temp: 22 + Math.sin(i / 3) * 3,
    // Using humidity slot to display soil moisture (%) for demo
    humidity: Math.round(60 + Math.cos(i / 4) * 10),
    rainfall: 0,
    ph: 6.5 + Math.sin(i / 8) * 0.2,
    n: 40 + (i % 5 === 0 ? -4 : 0),
    p: 32 + (i % 7 === 0 ? -3 : 0),
    k: 28 + (i % 9 === 0 ? -2 : 0),
  };
});

// Placeholder pump bands for first render
const demoPumpEvents = [
  { start: hoursBack(21), end: hoursBack(20), status: "ON" },
  { start: hoursBack(12.5), end: hoursBack(12), status: "ON" },
  { start: hoursBack(3.2), end: hoursBack(2.5), status: "ON" },
];

/* ------------------------------------------------------------------ */

const MotionBox = motion.create(Box);
const MotionGrid = motion.create(Grid);

const fadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(2px)" },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function IoTQualityDashboard() {
  const theme = useTheme();
  const soft = (c, a) => alpha(c, a);

  // Live data from MQTT
  const { connected, temperature, moisture, ph, npk, methane, pump, history } =
    useMqttIoT({ farmId: "demoFarm" });

  // Toolbar state
  const [range, setRange] = React.useState("24h");
  const [autoRefresh, setAutoRefresh] = React.useState(false);

  // Build a rolling chart-compatible series from live history, with graceful fallbacks.
  const seriesForCharts = React.useMemo(() => {
    // Temp series
    const temps = (history.temperature || []).map((d) => ({
      time: d.time,
      temp: Number(d.temp),
    }));

    // Moisture as percentage
    const moist = (history.moisture || []).map((d) => ({
      time: d.time,
      humidity:
        d.moisture != null
          ? Math.max(0, Math.min(100, Math.round(Number(d.moisture) * 100)))
          : undefined,
    }));

    // pH series
    const phs = (history.ph || []).map((d) => ({
      time: d.time,
      ph: Number(d.ph),
    }));

    // Naive merge by exact time key
    const combined = [];
    const mapByTime = new Map();

    const add = (arr, key) => {
      arr.forEach((r) => {
        const k = r.time;
        const prev = mapByTime.get(k) || { time: k };
        if (r[key] != null) prev[key] = r[key];
        mapByTime.set(k, prev);
      });
    };

    add(temps, "temp");
    add(moist, "humidity");
    add(phs, "ph");

    mapByTime.forEach((v) => combined.push(v));
    combined.sort((a, b) => new Date(a.time) - new Date(b.time));

    // NPK series for the NPK chart; if none, fall back to demo
    const npkSeries =
      (history.npk || []).length > 0
        ? history.npk
            .map((d) => ({
              time: d.time,
              n: Number(d.n),
              p: Number(d.p),
              k: Number(d.k),
            }))
            .sort((a, b) => new Date(a.time) - new Date(b.time))
        : demoSeries;

    return {
      main: combined.length ? combined : demoSeries,
      npk: npkSeries,
    };
  }, [history]);

  // Range filtering for charts (simple slice on end)
  const filteredMain = React.useMemo(() => {
    if (range === "6h") return seriesForCharts.main.slice(-6);
    if (range === "7d") return seriesForCharts.main; // weekly wiring later
    return seriesForCharts.main;
  }, [seriesForCharts.main, range]);

  const filteredNpk = React.useMemo(() => {
    if (range === "6h") return seriesForCharts.npk.slice(-6);
    if (range === "7d") return seriesForCharts.npk;
    return seriesForCharts.npk;
  }, [seriesForCharts.npk, range]);

  // Safe demo fallbacks
  const demoLast = demoSeries.at(-1);

  // Latest values for summary tiles (live → merged → demo)
  const latestTemp =
    temperature?.temp ?? filteredMain.at(-1)?.temp ?? demoLast.temp;

  const latestMoisturePct =
    moisture?.moisture != null
      ? Math.round(Number(moisture.moisture) * 100)
      : filteredMain.at(-1)?.humidity ?? demoLast.humidity;

  const latestPh = ph?.ph ?? filteredMain.at(-1)?.ph ?? demoLast.ph;

  const latestN = npk?.n ?? filteredNpk.at(-1)?.n ?? demoLast.n;

  const latestP = npk?.p ?? filteredNpk.at(-1)?.p ?? demoLast.p;

  const latestK = npk?.k ?? filteredNpk.at(-1)?.k ?? demoLast.k;

  const pumpOnNow = pump?.on ?? false;

  // Derive pump intervals for activity/durations from history.pump
  const pumpEvents = React.useMemo(() => {
    const items = history.pump || [];
    if (items.length < 2) return demoPumpEvents;

    const events = [];
    let currentOn = null;

    for (const entry of items.sort(
      (a, b) => new Date(a.time) - new Date(b.time)
    )) {
      if (entry.on && !currentOn) {
        currentOn = entry;
      } else if (!entry.on && currentOn) {
        events.push({
          start: new Date(currentOn.time),
          end: new Date(entry.time),
          status: "ON",
        });
        currentOn = null;
      }
    }
    if (currentOn) {
      events.push({
        start: new Date(currentOn.time),
        end: new Date(),
        status: "ON",
      });
    }
    return events.length ? events : demoPumpEvents;
  }, [history.pump]);

  return (
    <Box
      sx={{
        px: { xs: 2, md: 3 },
        py: { xs: 2, md: 3 },
        maxWidth: 1400,
        mx: "auto",
      }}
    >
      {/* Hero header */}
      <MotionBox
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        sx={{
          mb: 2.5,
          borderRadius: 3,
          position: "relative",
          overflow: "hidden",
          border: `1px solid ${soft(theme.palette.success.main, 0.16)}`,
          background: `linear-gradient(180deg, ${soft(
            theme.palette.success.light,
            0.1
          )}, ${soft(theme.palette.success.light, 0.04)})`,
          backdropFilter: "blur(8px)",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: `radial-gradient(1200px 300px at 10% 0%, ${soft(
              theme.palette.success.main,
              0.18
            )} 0%, transparent 60%), radial-gradient(900px 260px at 90% 0%, ${soft(
              theme.palette.success.main,
              0.12
            )} 0%, transparent 60%)`,
          }}
        />
        <Box sx={{ position: "relative", p: { xs: 2, md: 3 } }}>
          <Stack
            direction="row"
            alignItems="baseline"
            justifyContent="space-between"
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Typography variant="h5" sx={{ fontWeight: 800 }}>
                IoT Monitoring Dashboard
              </Typography>
              <Chip
                size="small"
                variant="outlined"
                label={connected ? "Connected" : "Connecting..."}
                color={connected ? "success" : "default"}
              />
            </Stack>
            <LastUpdated timestamp={now.toISOString()} />
          </Stack>
        </Box>
      </MotionBox>

      {/* Top row: Summary + Weather placeholder */}
      <Grid container spacing={2.25}>
        <MotionGrid
          item
          xs={12}
          md={8}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
        >
          <SensorSummaryCards
            temp={latestTemp}
            moisturePct={latestMoisturePct}
            ph={latestPh}
            n={latestN}
            p={latestP}
            k={latestK}
            methanePpm={methane?.ppm ?? 0}
            pumpOnNow={pumpOnNow}
          />
        </MotionGrid>

        <MotionGrid
          item
          xs={12}
          md={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
        >
          {/* Weather card is static placeholder; later swap with free API data */}
          <WeatherCard
            location="Shibpur, Howrah"
            tempC={Math.round(latestTemp)}
            humidity={latestMoisturePct}
            windKph={11}
            precipMm={0}
            condition="Local"
          />
        </MotionGrid>

        {/* Toolbar */}
        <MotionGrid
          item
          xs={12}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
        >
          <LegendToolbar
            range={range}
            onRangeChange={setRange}
            autoRefresh={autoRefresh}
            onToggleRefresh={setAutoRefresh}
            showLegend
            legend={[
              { label: "Temp (°C)", color: "#ff9800" },
              { label: "Soil Moisture (%)", color: "#26c6da" },
              { label: "pH", color: "#66bb6a" },
              { label: "NPK", color: theme.palette.info.light || "#90caf9" },
            ]}
          />
        </MotionGrid>

        {/* Trends + Pump column */}
        <MotionGrid
          item
          xs={12}
          md={8}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
        >
          <SensorTrendsChart data={filteredMain} />
        </MotionGrid>

        <MotionGrid
          item
          xs={12}
          md={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={5}
        >
          <PumpActivityChart events={pumpEvents} pumpOnNow={pumpOnNow} />
          <Box sx={{ my: 2 }} />
          <WateringScheduleChart events={pumpEvents} />
        </MotionGrid>

        {/* Divider */}
        <Grid item xs={12}>
          <Divider sx={{ my: 1 }} />
        </Grid>

        {/* NPK row */}
        <MotionGrid
          item
          xs={12}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={6}
        >
          <NPKTrendsChart data={filteredNpk} />
        </MotionGrid>
      </Grid>
    </Box>
  );
}
