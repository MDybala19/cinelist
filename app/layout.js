import "./globals.css";
import AppShell from "../components/AppShell";

export const metadata = {
  title: "CineList",
  description: "Discover movies and build your personal watchlist.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// The root layout wraps every page. AppShell is where the shared
// watchlist state lives (state lifted to the layout level).
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
