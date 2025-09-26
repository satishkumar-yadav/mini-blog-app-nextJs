import type { Metadata } from "next";
import Link from 'next/link';
import "./globals.css";

export const metadata: Metadata = {
  title: "Mini Blog App",
  description: "Developed by Satish Kumar Yadav",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-blue-600 ">
          <div className="flex text-white p-4 gap-3 ">
            <Link className="hover:font-bold hover:text-pink-400" href="/">Home</Link>
            <Link className="hover:font-bold hover:text-pink-400" href="/blog">Blog</Link>
            <Link className="hover:font-bold hover:text-pink-400" href="/about">About</Link>
            <Link className="hover:font-bold hover:text-pink-400" href="/api/info">API Info</Link>
            <Link className="hover:font-bold hover:text-pink-400" href="/server-time">Server Time</Link>
          </div>
        </nav>

        <main className="min-h-screen">{children}</main>

        <footer className="bg-gray-800 text-white p-2 text-center mt-8">
          &copy; {new Date().getFullYear()} Mini Blog App
        </footer>
      </body>
    </html>
  );
}














////////////////////////////////////////////

// jsx code :

// export default function RootLayout({ children }) {
//   return (
//     <html>
//     <body>
//       <nav className="flex bg-blue-600 text-white p-4 justify-between">
//         <div>
//           <Link className="mr-4" href="/">Home</Link>
//           <Link className="mr-4" href="/blog">Blog</Link>
//           <Link href="/about">About</Link>
//         </div>
//       </nav>
//       <main className="min-h-screen">{children}</main>
//       <footer className="bg-gray-800 text-white p-2 text-center mt-8">
//         &copy; {new Date().getFullYear()} Mini Blog App
//       </footer>
//     </body>
//     </html>
//   );
// }






