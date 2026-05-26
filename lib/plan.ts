import { cookies } from "next/headers";

export function getCurrentPlan() {
  return cookies().get("tokpulse_plan")?.value === "pro" ? "pro" : "free";
}

export function isProPlan() {
  return getCurrentPlan() === "pro";
}
