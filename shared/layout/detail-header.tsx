'use client'

import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import React from 'react'

interface DetailHeaderProps {
    title: string
}

export const DetailHeader: React.FC<DetailHeaderProps> = ({ title }) => {
    const router = useRouter()

  return (
    <div className="px-4 py-6">
      <button
        onClick={() => router.back()}
        className="flex items-center text-sm text-gray-600 hover:text-gray-800"
      >
        <ArrowLeft className="h-4 w-4 mr-1" />
        Go back
      </button>

      <h1 className="mt-4 text-xl md:text-2xl font-bold text-gray-900">
        {title}
      </h1>
    </div>
  )
}
