import "./globals.css";

export const metadata = {
  title: "Zahva Meisalva Zailla | Portofolio",
  description: "Portofolio pribadi Zahva Meisalva Zailla",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        {children}
      </body>
    </html>
  );
}
