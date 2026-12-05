export type Profile = {
  id: string;
  first_name: string;
  last_name: string;
  username: string;
  created_at: string;
};

export type LocalUser = {
  id: string;
  email: string;
};

export type AuthContextType = {
  user: LocalUser | null;
  profile: Profile | null;
  loading: boolean;
  updateProfile: (profile: Profile) => void;
};