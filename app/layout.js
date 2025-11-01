export const metadata = {
  title: 'Top 3 US Growth Stocks - Q1 2025',
  description: 'Research on top 3 US stocks with potential for 10% growth in next 3 months',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
