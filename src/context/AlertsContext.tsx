import React, { createContext, useContext, useState, ReactNode } from "react";
import { AnomalyAlert } from "../utils/anomalyDetector";

interface AlertsContextType {
  alerts: AnomalyAlert[];
  addAlert: (alert: AnomalyAlert) => void;
  setAlerts: (alerts: AnomalyAlert[]) => void;
}

const AlertsContext = createContext<AlertsContextType | undefined>(undefined);

export const useAlerts = () => {
  const context = useContext(AlertsContext);
  if (!context) throw new Error("useAlerts must be used within AlertsProvider");
  return context;
};

export const AlertsProvider = ({ children }: { children: ReactNode }) => {
  const [alerts, setAlerts] = useState<AnomalyAlert[]>([]);
  const addAlert = (alert: AnomalyAlert) => setAlerts((prev) => [alert, ...prev]);
  return (
    <AlertsContext.Provider value={{ alerts, addAlert, setAlerts }}>
      {children}
    </AlertsContext.Provider>
  );
};
