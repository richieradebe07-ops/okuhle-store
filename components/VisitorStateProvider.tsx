"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { resolveState, type VisitorState } from "@/lib/ladder";

const SUBSCRIBED_KEY = "okuhle_subscribed";

type Ctx = {
  state: VisitorState;
  /** Call after a successful newsletter signup so the ladder advances. */
  markSubscribed: () => void;
  ready: boolean;
};

const VisitorCtx = createContext<Ctx>({
  state: "anonymous",
  markSubscribed: () => {},
  ready: false,
});

/** Resolves the visitor's rung on the commitment ladder from this device's localStorage. */
export function VisitorStateProvider({ children }: { children: ReactNode }) {
  const [subscribed, setSubscribed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setSubscribed(localStorage.getItem(SUBSCRIBED_KEY) === "1");
    } catch {
      // storage blocked — treated as a first-time visitor, the safe default
    } finally {
      setReady(true);
    }
  }, []);

  const markSubscribed = () => {
    setSubscribed(true);
    try {
      localStorage.setItem(SUBSCRIBED_KEY, "1");
    } catch {
      // ignore
    }
  };

  const state = resolveState({ subscribed });

  return (
    <VisitorCtx.Provider value={{ state, markSubscribed, ready }}>{children}</VisitorCtx.Provider>
  );
}

export const useVisitorState = () => useContext(VisitorCtx);
