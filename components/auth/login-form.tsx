'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false)

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    setIsLoading(true)

    // Simulasi login delay
    setTimeout(() => {
      setIsLoading(false)
      alert('Login logic here')
    }, 2000)
  }

  return (
    <div className="w-full max-w-md space-y-8">
      {/* Header Text */}
      <div className="text-left">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Welcome back! Please enter your details.
        </p>
      </div>

      {/* Form Area */}
      <form onSubmit={onSubmit} className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm leading-none font-medium text-gray-700"
            >
              Email
            </label>
            <Input
              id="email"
              placeholder="Enter your email"
              type="email"
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-sm leading-none font-medium text-gray-700"
            >
              Password
            </label>
            <Input
              id="password"
              placeholder="••••••••"
              type="password"
              required
            />
          </div>
        </div>

        {/* Forgot Password Link */}
        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-xs font-semibold text-gray-900 hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <Button disabled={isLoading} type="submit">
          {isLoading ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>

      {/* Footer / Sign Up Link */}
      <div className="text-center text-xs text-gray-500">
        Don&apos;t have an account?{' '}
        <Link
          href="/register"
          className="font-semibold text-red-600 hover:underline"
        >
          Sign up for free!
        </Link>
      </div>
    </div>
  )
}
