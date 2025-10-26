import './globals.css'

export const metadata = {
  title: 'TeamFlow - Project Management Made Simple',
  description: 'Collaborate with your team and manage projects efficiently',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

