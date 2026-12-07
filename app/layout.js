import "./globals.css";

export const metadata = {
  title: "Akora — Learn beyond the classroom",
  description: "A learning space built for Ghanaian students.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}