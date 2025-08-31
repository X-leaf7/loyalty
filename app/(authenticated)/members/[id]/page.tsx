import { MemberDetailPage } from "@/features/members/pages"

interface PageProps {
    params: Promise<{ id: string }>
}

const Page = async ({ params }: PageProps) => {
    const { id } = await params

    return (
        <>
            <MemberDetailPage id={id} />
        </>
    )
}

export default Page
