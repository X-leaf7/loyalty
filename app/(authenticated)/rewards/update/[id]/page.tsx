import { RewardUpdate } from "@/features/rewards/pages"

interface PageProps {
    params: Promise<{ id: string }>
}

const Page = async ({ params }: PageProps) => {
    const { id } = await params
    return (
        <RewardUpdate rewardId={id}/>
    )
}

export default Page
