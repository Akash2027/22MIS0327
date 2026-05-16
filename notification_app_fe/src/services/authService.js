import { log } from "../utils/logger";

const API_URL = "http://localhost:5000/notifications";

export const fetchNotifications = async () => {
  try {
    log("INFO", "Fetching notifications started");

    const response = await fetch(API_URL);

    log("INFO", `Response status: ${response.status}`);

    const data = await response.json();

    log("INFO", "Notifications fetched successfully");

    return data.notifications || [];

  } catch (error) {
    log("ERROR", "Error fetching notifications", error);
    return [];
  }
};