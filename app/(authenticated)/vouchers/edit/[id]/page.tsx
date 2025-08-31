import { VoucherEdit } from "@/features/vouchers/pages"

interface PageProps {
    params: Promise<{ id: string }>
}

const Page = async ({ params }: PageProps) => {
    const { id } = await params
    
    return (
        <VoucherEdit id={id} />
    )
}

export default Page
