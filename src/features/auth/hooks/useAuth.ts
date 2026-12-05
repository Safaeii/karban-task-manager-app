import { useEffect, useState } from "react";
import type { LocalUser, Profile } from "../types/types";
import { ensureDefaultCategories } from "../../categories/api/categoriesApi";

const USER_KEY = "karban_local_user";
const PROFILE_KEY = "karban_local_profile";

const defaultUser: LocalUser = {
  id: "karban-local-user",
  email: "local@karban.app",
};

const defaultProfile: Profile = {
  id: defaultUser.id,
  first_name: "کاربر",
  last_name: "کاربان",
  username: "karban_user",
  created_at: new Date().toISOString(),
};

function useAuth() {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(USER_KEY);
      const savedProfile = localStorage.getItem(PROFILE_KEY);

      const currentUser: LocalUser = savedUser
        ? JSON.parse(savedUser)
        : defaultUser;

      const currentProfile: Profile = savedProfile
        ? JSON.parse(savedProfile)
        : defaultProfile;

      localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
      localStorage.setItem(PROFILE_KEY, JSON.stringify(currentProfile));

      setUser(currentUser);
      setProfile(currentProfile);

      ensureDefaultCategories(currentUser.id).catch(console.error);
    } catch (error) {
      console.error("Local authentication error:", error);
      setUser(defaultUser);
      setProfile(defaultProfile);
    } finally {
      setLoading(false);
    }
  }, []);

  function updateProfile(newProfile: Profile) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(newProfile));
    setProfile(newProfile);
  }

  return {
    user,
    profile,
    loading,
    updateProfile,
  };
}

export { useAuth };