import type { Metadata } from "next";
import { Lexend_Deca } from "next/font/google";
import "@/app/globals.css";
import { APP_NAME, APP_DESCRIPTION, SERVER_URL } from "@/lib/constants";
import { ThemeProvider } from "next-themes";

const lexen_deca = Lexend_Deca({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: ` %s | ProAuto`,
    default: APP_NAME,
  },
  description: APP_DESCRIPTION,
  metadataBase: new URL(SERVER_URL),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* <body className={`${lexen_deca.className}  antialiased`}>
        <ThemeProvider
          attribute='class'
          defaultTheme='light'
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body> */}

      <body className={`${lexen_deca.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <main className="max-w-8xl mx-auto px-4">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
