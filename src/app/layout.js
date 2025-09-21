import "./globals.css";


export const metadata = {
  title: "Buscador de CEP",
  description: "Site para bucar CEPs no Brasil",
  icons: {
    icon: '/cep-favicon.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <head>
        <link rel="icon" href="/cep-favicon.svg" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
