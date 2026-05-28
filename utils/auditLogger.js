export const addAuditLog = (action, target, before, after) => {
  const log = {
    timestamp: new Date().toISOString(),
    actor: { name: localStorage.getItem("userName"), role: localStorage.getItem("userRole") },
    action, target, before, after
  };
  const existingLogs = JSON.parse(localStorage.getItem("auditLogs") || "[]");
  localStorage.setItem("auditLogs", JSON.stringify([...existingLogs, log]));
};