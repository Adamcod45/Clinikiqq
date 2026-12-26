// No sign-in backend yet: the register form keeps the person's details in this browser
// so the dashboard can greet them. Swap for a real API call when you add a database.

export type Role = "doctor" | "patient" | "clinic";

export type Profile = { role: Role; name: string } & Record<string, string>;

const KEY = "cliniciq:profile";

export const HOME: Record<Role, string> = {
  doctor: "/dashboard/doctors",
  patient: "/dashboard/patients",
  clinic: "/dashboard/clinics",
};

export const saveProfile = (p: Profile) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage blocked: the dashboard just uses the demo name */
  }
};

export const loadProfile = (): Profile | null => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Profile) : null;
  } catch {
    return null;
  }
};

export const clearProfile = () => {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* nothing to clear */
  }
};
