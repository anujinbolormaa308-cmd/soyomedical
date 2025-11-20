import "./globals.css";

export const metadata = {
  title: "Сэтгэл Зүйн Хуудас",
  description: "Сэтгэл зүй, зөвлөгөө, тайвшруулах агуулга",
};

export default function RootLayout({ children }) {
  return (
    <html lang="mn">
      <body className="bg-black text-white">{children}</body>
    </html>
  );
}
