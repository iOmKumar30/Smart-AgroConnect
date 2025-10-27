import mqtt from "mqtt";

let client = null;
let handlers = { onConnect: null, onMessage: null, onError: null };

export function createMqttClient({
  url,
  username,
  password,
  clientPrefix,
  onConnect,
  onMessage,
  onError,
} = {}) {
  // Hardcode (temporarily) or pull from import.meta.env
  const V = import.meta.env;
  const u = url ?? V.VITE_MQTT_URL;
  const user = username ?? V.VITE_MQTT_USERNAME;
  const pass = password ?? V.VITE_MQTT_PASSWORD;
  const prefix = clientPrefix ?? V.VITE_MQTT_CLIENT_PREFIX ?? "webapp_";

  console.log("[MQTT] url", u, "user", user);

  if (!u) throw new Error("MQTT URL missing (VITE_MQTT_URL).");

  handlers = { onConnect, onMessage, onError };

  const clientId = `${prefix}${Math.random().toString(16).slice(2)}`;
  client = mqtt.connect(u, {
    clientId,
    username: user,
    password: pass,
    protocol: "wss",
    clean: true,
    reconnectPeriod: 2000,
    connectTimeout: 15000,
    keepalive: 30,
    resubscribe: true,
  });

  client.on("connect", () => {
    console.log("[MQTT] connected");
    handlers.onConnect?.();
  });
  client.on("message", (topic, payload) => {
    try {
      const text = payload?.toString?.() || "";
      const json = text ? JSON.parse(text) : null;
      handlers.onMessage?.(topic, json);
    } catch (e) {
      handlers.onMessage?.(topic, {
        _raw: payload?.toString?.(),
        _parseError: true,
      });
    }
  });
  client.on("error", (e) => {
    console.error("[MQTT] error", e);
    handlers.onError?.(e);
  });
  client.on("reconnect", () => console.warn("[MQTT] reconnecting…"));
  client.on("close", () => console.warn("[MQTT] closed"));
  client.on("end", () => console.warn("[MQTT] ended"));

  return client;
}

export function subscribe(topic, qos = 0) {
  if (!client)
    throw new Error("MQTT client not created. Call createMqttClient first.");
  return new Promise((resolve, reject) => {
    client.subscribe(topic, { qos }, (err, granted) => {
      if (err) return reject(err);
      console.log("[MQTT] subscribed", granted);
      resolve(granted);
    });
  });
}

export function disconnect() {
  if (client) {
    const c = client;
    client = null;
    c.end(true);
  }
}
