import { Outlet } from "react-router";
import { FloatingNavbar } from "./FloatingNavbar";
import { AnimatedBackground } from "./AnimatedBackground";

export function RootLayout() {
  return (
    <div className="min-h-screen relative" style={{ background: '#06060b' }}>
      {/* Global Fluid Gradient Mesh Background */}
      <AnimatedBackground />

      {/* Ultra-Premium Floating Glassmorphic Navbar */}
      <FloatingNavbar />

      {/* Main Content — z-index above background */}
      <main className="relative" style={{ zIndex: 1 }}>
        <Outlet />
      </main>
    </div>
  );
}
