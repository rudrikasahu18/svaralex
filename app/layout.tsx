import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SvaraLex — Official Citizen Legal Dispatcher",
  description: "Voice-first legal rights and statutory grievance dispatcher",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="bg-[#070b14] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
