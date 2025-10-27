import { useEffect, useRef, useState } from "react";
import {
  createMqttClient,
  disconnect,
  subscribe,
} from "../services/mqttClient";

const MAX_POINTS = 300;

export default function useMqttIoT({ farmId = "demoFarm" } = {}) {
  const [connected, setConnected] = useState(false);
  const [temperature, setTemperature] = useState(null);
  const [moisture, setMoisture] = useState(null);
  const [ph, setPh] = useState(null);
  const [npk, setNpk] = useState(null);
  const [methane, setMethane] = useState(null);
  const [pump, setPump] = useState(null);

  const hist = useRef({
    temperature: [],
    moisture: [],
    ph: [],
    npk: [],
    methane: [],
    pump: [],
  });
  const initRef = useRef(false);

  useEffect(() => {
    if (initRef.current) return;
    initRef.current = true;

    console.log("[MQTT] init hook for farmId:", farmId);

    createMqttClient({
      onConnect: async () => {
        console.log("[MQTT] onConnect -> subscribing…");
        try {
          await Promise.all([
            subscribe(`iot/${farmId}/env/temperature`),
            subscribe(`iot/${farmId}/soil/moisture`),
            subscribe(`iot/${farmId}/soil/ph`),
            subscribe(`iot/${farmId}/soil/npk`),
            subscribe(`iot/${farmId}/air/methane`),
            subscribe(`iot/${farmId}/pump/state`),
          ]);
          console.log("[MQTT] all topics subscribed");
          setConnected(true);
        } catch (e) {
          console.error("[MQTT] subscribe error", e);
        }
      },
      onMessage: (topic, data) => {
        console.log("[MQTT] msg", topic, data);
        if (!data) return;
        if (topic.endsWith("/env/temperature"))
          pushSet("temperature", data, setTemperature);
        else if (topic.endsWith("/soil/moisture"))
          pushSet("moisture", data, setMoisture);
        else if (topic.endsWith("/soil/ph")) pushSet("ph", data, setPh);
        else if (topic.endsWith("/soil/npk")) pushSet("npk", data, setNpk);
        else if (topic.endsWith("/air/methane"))
          pushSet("methane", data, setMethane);
        else if (topic.endsWith("/pump/state")) pushSet("pump", data, setPump);
      },
      onError: (e) => console.error("[MQTT] error (hook)", e),
    });

    function pushSet(key, value, setter) {
      setter(value);
      const arr = hist.current[key];
      arr.push(value);
      if (arr.length > MAX_POINTS) arr.shift();
    }

    return () => {
      console.log("[MQTT] cleanup");
      setConnected(false);
      disconnect();
      initRef.current = false;
    };
  }, [farmId]);

  return {
    connected,
    temperature,
    moisture,
    ph,
    npk,
    methane,
    pump,
    history: hist.current,
  };
}
