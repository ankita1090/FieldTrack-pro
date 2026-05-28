// Background location check logic
export const checkLocationStatus = (isPunchedIn, isGpsEnabled) => {
  if (isPunchedIn && !isGpsEnabled) {
    // PRD 5.4.1: Alert Admin/Editor within 2 minutes
    const alert = {
      type: "LOCATION_DISABLED",
      timestamp: new Date().toISOString(),
      message: "Employee disabled GPS while punched in!",
      severity: "CRITICAL"
    };
    
    // Log in audit for compliance
    const existingLogs = JSON.parse(localStorage.getItem("auditLogs") || "[]");
    localStorage.setItem("auditLogs", JSON.stringify([...existingLogs, alert]));
    
    return alert;
  }
  return null;
};