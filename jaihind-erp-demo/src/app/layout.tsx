import 'bootstrap/dist/css/bootstrap.min.css';
import '@/styles/globals.css';
import Providers from './providers';

export const metadata = {
  title: 'JaiHind College ERP',
  description: 'College Management System',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
