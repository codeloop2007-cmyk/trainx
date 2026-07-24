import { useAuth } from "@clerk/expo";
import React, { createContext, useContext, useEffect, useState } from "react";

import { OutsideProviderError } from "@/core/errors/errors";
import { userRepo } from "./user_repo";

type UserProviderProps = {
  children: React.ReactNode;
};

type UserContextType = {
  userState: UserState;
  error: string | null;
};

type UserState =
  | {
      loaded: true;
      isUserSynced: boolean;
    }
  | {
      loaded: false;
    };

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: UserProviderProps) {
  const { isSignedIn, getToken, signOut } = useAuth();

  const [userState, setUserState] = useState<UserState>({
    loaded: false,
  });

  const [error, setError] = useState<string | null>(null);
  //init

  useEffect(() => {
    async function init() {
      if (userState.loaded) {
        return;
      }
      const isUserSynced = await userRepo.isUserSynced();
      setUserState({
        loaded: true,
        isUserSynced,
      });
    }

    init();
  }, []);

  useEffect(() => {
    async function run() {
      if (!userState.loaded) {
        return;
      }

      if (isSignedIn === undefined) {
        return;
      }

      if (!isSignedIn) {
        if (userState.isUserSynced) {
          await userRepo.deleteUserCache();
          setUserState({ loaded: true, isUserSynced: false });
        }
        return;
      }
      if (userState.isUserSynced) {
        return;
      }
      const token = await getToken();

      if (!token) {
        throw new Error("Invalid authentication token.");
      }

      const result = await userRepo.syncUser(token);

      if (!result.success) {
        setError(result.error);
        await signOut();

        setUserState({
          loaded: true,
          isUserSynced: false,
        });

        return;
      }

      setUserState({
        loaded: true,
        isUserSynced: true,
      });
    }

    run();
  }, [userState, isSignedIn, getToken, signOut]);
  useEffect(() => {
    if (error) {
      console.error(error);
    }
  }, [error]);

  return (
    <UserContext.Provider
      value={{
        userState,
        error,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);

  if (!context) {
    throw new OutsideProviderError("user");
  }

  return context;
}
