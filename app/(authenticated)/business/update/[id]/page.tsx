import { BusinessUpdate } from "@/features/business/pages"

interface PageProps {
  params: Promise<{ id: string }>
}

const Page = async ({ params }: PageProps) => {
  const { id } = await params

  return (
    <BusinessUpdate id={id} />
  )
}

export default Page
