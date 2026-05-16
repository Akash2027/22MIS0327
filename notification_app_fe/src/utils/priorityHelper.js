export const getWeight = (type) => {
  if (type === "Placement") return 3;
  if (type === "Result") return 2;
  return 1;
};

export const getTopNotifications = (notifications, n = 10) => {
  return notifications
    .sort((a, b) => {
      if (getWeight(b.Type) === getWeight(a.Type)) {
        return new Date(b.Timestamp) - new Date(a.Timestamp);
      }
      return getWeight(b.Type) - getWeight(a.Type);
    })
    .slice(0, n);
};