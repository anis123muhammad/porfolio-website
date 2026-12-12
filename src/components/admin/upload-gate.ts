"use client";

import { createContext, useContext } from "react";

/**
 * Lets upload fields tell the surrounding editor form that a file is still in
 * flight. The returned function marks that upload as finished.
 */
export const UploadGateContext = createContext<() => () => void>(
  () => () => {},
);

export function useUploadGate() {
  return useContext(UploadGateContext);
}
