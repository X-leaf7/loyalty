import React from 'react'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { TOKEN_NAME } from '@/shared/constants'
import { MainLayout } from '@/shared/layout'

const Layout = async ({
    children,
}: Readonly<{
    children: React.ReactNode
}>) => {
    const cookieStore = await cookies()
    const token = cookieStore.get(TOKEN_NAME)

    if (!token) {
        redirect('/login')
    }

    return (
        <MainLayout>
            {children}
        </MainLayout>
    )
}

export default Layout
