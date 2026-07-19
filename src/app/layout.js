import "./globals.css";

export const metadata = {
  title: "Dennis.dev | Front-End Web Developer",
  description:
    "Crafting high-performance, visually stunning, and responsive digital experiences with clean layout architectures.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
