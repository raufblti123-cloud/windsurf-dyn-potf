import './globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata = {
  title: 'Rauf Khan - Generative AI Specialist',
  description: 'Portfolio of Rauf Khan, a Generative AI Specialist from Pakistan',
  keywords: 'Generative AI, Machine Learning, AI Specialist, Portfolio',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-darker text-white">
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
