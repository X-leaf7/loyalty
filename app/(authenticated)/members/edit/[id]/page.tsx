import { UserEdit } from "@/features/members"

interface PageProps {
  params: Promise<{ id: string }>
}

const Page = async ({ params }: PageProps) => {
  const { id } = await params

  return (
    <UserEdit id={id} />
  )
}

export default Page
