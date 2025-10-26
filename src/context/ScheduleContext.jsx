import { createContext, useContext, useState } from "react";

const ScheduleContext = createContext();

export const useSchedule = () => useContext(ScheduleContext);

export const ScheduleProvider = ({ children }) => {
  const [scheduledClasses, setScheduledClasses] = useState([]);

  const addClass = (newClass) => {
    setScheduledClasses((prev) => [...prev, newClass]);
  };

  return (
    <ScheduleContext.Provider value={{ scheduledClasses, addClass }}>
      {children}
    </ScheduleContext.Provider>
  );
};
