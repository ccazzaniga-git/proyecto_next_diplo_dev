import "./globals.css";

export const metadata = {
  title: "Aprendiendo Next",
  description: "Primer intento de uso de next",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
