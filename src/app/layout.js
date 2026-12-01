import "./globals.css";

export const metadata = {
  title: "Recharge App",
  description: "Mobile Recharge System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}