// Global providers. Order matters: React Query is outermost, then auth (which can use it).
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

import { AuthProvider } from "../../context/AuthContext.jsx";
import { queryClient } from "../../lib/queryClient.js";

function AppProviders({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        {children}
        <Toaster position="top-right" />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default AppProviders;
