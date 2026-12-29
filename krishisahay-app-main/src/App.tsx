import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import WelcomeScreen from "./pages/WelcomeScreen";
import ChatScreen from "./pages/ChatScreen";
import ImageQueryScreen from "./pages/ImageQueryScreen";
import SchemeScreen from "./pages/SchemeScreen";
import ProfileScreen from "./pages/ProfileScreen";
import AppLayout from "./components/AppLayout";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WelcomeScreen />} />
          <Route element={<AppLayout />}>
            <Route path="/chat" element={<ChatScreen />} />
            <Route path="/scan" element={<ImageQueryScreen />} />
            <Route path="/schemes" element={<SchemeScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
