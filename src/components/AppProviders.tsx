import React, { useEffect } from "react";
import { AlertsProvider, useAlerts } from "../context/AlertsContext";
import { NotificationProvider, useNotification } from "../context/NotificationContext";
import { detectAnomalies } from "../utils/anomalyDetector";
import AlertsCard from "./AlertsCard";
import NotificationBanner from "./NotificationBanner";

// This component will wrap the dashboard and handle anomaly detection
const AlertsManager: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { setAlerts } = useAlerts();
  const { showNotification } = useNotification();
  const hasShownRef = React.useRef(false);

  useEffect(() => {
    const anomalies = detectAnomalies();
    setAlerts(anomalies);
    if (anomalies.length > 0 && !hasShownRef.current) {
      showNotification(
        `⚠️ ${anomalies[0].building} | ${anomalies[0].time} | ${anomalies[0].detectedLoad} kW detected (expected ${anomalies[0].expectedRange}) | ${anomalies[0].suggestedAction}`
      );
      hasShownRef.current = true;
    }
  }, [setAlerts, showNotification]);

  return (
    <>
      <NotificationBanner />
      <AlertsCard />
      {children}
    </>
  );
};

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <NotificationProvider>
    <AlertsProvider>
      <AlertsManager>{children}</AlertsManager>
    </AlertsProvider>
  </NotificationProvider>
);
