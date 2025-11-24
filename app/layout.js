export const metadata = {
  title: "Sunny Garden Play Scene",
  description: "A playful 3D animated garden with a clever 1-year-old child.",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
