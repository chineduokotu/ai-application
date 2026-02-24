import { createContext, useContext, useState, ReactNode } from "react";

type UserContextType = {
  avatarUri: string;
  setAvatarUri: (uri: string) => void;
  username: string;
  setUsername: (name: string) => void;
  fullName: string;
};

const defaultAvatar =
  "https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?q=80&w=256&auto=format&fit=crop";

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [avatarUri, setAvatarUri] = useState<string>(defaultAvatar);
  const [username, setUsername] = useState<string>("Chika00");
  const [fullName, setFullName] = useState<string>("Chika Mpamugo");

  return (
    <UserContext.Provider
      value={{
        avatarUri,
        setAvatarUri,
        username,
        setUsername,
        fullName,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
