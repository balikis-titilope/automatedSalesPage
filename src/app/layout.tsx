import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Salesperson Landing Page',
    description: 'Dynamic Salesperson Landing Page System',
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
