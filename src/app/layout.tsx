import React from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Georgia, serif" }}>
        {/* Header */}
        <header
          style={{
            backgroundColor: "#4a2c2a",
            color: "white",
            padding: "20px",
            textAlign: "center",
          }}
        >
          <h1>📚 City Library</h1>
        </header>

        {/* Main */}
        <main style={{ padding: "30px" }}>{children}</main>

        {/* Footer */}
        <footer
          style={{
            backgroundColor: "#4a2c2a",
            color: "white",
            padding: "15px",
            textAlign: "center",
            marginTop: "40px",
          }}
        >
          <p>© 2025 City Library | All Rights Reserved</p>
        </footer>
      </body>
    </html>
  );
}
