'use client'

import { z } from 'zod'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { DetailHeader } from '@/shared/layout'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'
import { useBusinessContext } from '@/features/business/providers'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/shared/components/ui/select'

import { CreateBusinessUserPayload } from '../../types'
import { memberService } from '../../services'

const formSchema = z
  .object({
    full_name: z.string().optional(),
    phone: z.string().optional(),
    business_user_email: z.string().email(),
    business_user_password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
    business_id: z.string().uuid({ message: 'Please select a valid business' }),
  })
  .refine((data) => data.business_user_password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

interface FormData extends CreateBusinessUserPayload {
  confirmPassword: string
}

export const UserCreate = () => {
  const [loading, setLoading] = useState(false)
  const { fetchBusinesses, businesses } = useBusinessContext()
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      full_name: '',
      phone: '',
      business_user_email: '',
      business_user_password: '',
      confirmPassword: '',
      business_id: '',
    },
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    const { confirmPassword, ...rest } = data
    const payload: CreateBusinessUserPayload = rest

    try {
      const res = await memberService.createBusinessUser(payload)
      toast.success('User Created Successfully!')
    } catch (err) {
      console.error('Error check:', err)
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      toast.error(errorMessage);
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBusinesses()
  }, [])

  return (
    <div className="px-4 py-6">
      <DetailHeader title="Create a business user" />

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-6">
        {/* Full Name */}
        <div>
          <Label htmlFor="full_name">Full Name</Label>
          <Input id="full_name" {...register('full_name')} />
        </div>

        {/* Phone */}
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" {...register('phone')} />
        </div>

        {/* Email */}
        <div>
          <Label htmlFor="business_user_email">Email</Label>
          <Input id="business_user_email" type="email" {...register('business_user_email')} />
          {errors.business_user_email && (
            <p className="text-sm text-red-600 mt-1">{errors.business_user_email.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <Label htmlFor="business_user_password">Password</Label>
          <Input id="business_user_password" type="password" {...register('business_user_password')} />
          {errors.business_user_password && (
            <p className="text-sm text-red-600 mt-1">{errors.business_user_password.message}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <Label htmlFor="confirmPassword">Confirm Password</Label>
          <Input id="confirmPassword" type="password" {...register('confirmPassword')} />
          {errors.confirmPassword && (
            <p className="text-sm text-red-600 mt-1">{errors.confirmPassword.message}</p>
          )}
        </div>

        {/* Business Select */}
        <div>
          <Label>Business</Label>
          <Select onValueChange={(val) => setValue('business_id', val)}>
            <SelectTrigger>
              <SelectValue placeholder="Select a business" />
            </SelectTrigger>
            <SelectContent>
              {businesses.map((biz) => (
                <SelectItem key={biz.id} value={biz.id}>
                  {biz.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.business_id && (
            <p className="text-sm text-red-600 mt-1">{errors.business_id.message}</p>
          )}
        </div>

        {/* Submit */}
        <div>
          <Button type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create User'}
          </Button>
        </div>
      </form>
    </div>
  )
}
