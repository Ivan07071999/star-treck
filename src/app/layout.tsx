import { ThemeProvider } from '../context';
import { metadata } from './metadata';
import './globals.css';

export { metadata };

const themeScript =
  "try{var t=localStorage.getItem('theme');" +
  "if(t==='light'||t==='dark')document.body.className=t;}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
