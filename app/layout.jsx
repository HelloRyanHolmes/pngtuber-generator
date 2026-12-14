import './style.css';
export const metadata = {
  title: "Peak PNGtuber Builder",
  description: "Layer images to create your Peak character",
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
