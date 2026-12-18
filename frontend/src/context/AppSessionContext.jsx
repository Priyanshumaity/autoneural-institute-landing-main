'use client';

import React, { createContext, useContext, useState } from 'react';

const AppSessionContext = createContext(null);

/**
 * Holds verified student, faculty, and Master Admin Bearer tokens strictly in React memory
 * (never persisted to localStorage or sessionStorage).
 */
export function AppSessionProvider({ children }) {
  const [portalToken, setPortalToken] = useState(null);
  const [adminToken, setAdminToken] = useState(null);
  const [facultyToken, setFacultyToken] = useState(null);
  const [lastVerifiedPayment, setLastVerifiedPayment] = useState(null);

  return (
    <AppSessionContext.Provider
      value={{
        portalToken,
        setPortalToken,
        adminToken,
        setAdminToken,
        facultyToken,
        setFacultyToken,
        lastVerifiedPayment,
        setLastVerifiedPayment,
      }}
    >
      {children}
    </AppSessionContext.Provider>
  );
}

export function useAppSession() {
  const ctx = useContext(AppSessionContext);
  if (!ctx) {
    throw new Error('useAppSession must be used inside AppSessionProvider.');
  }
  return ctx;
}
