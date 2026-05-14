'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { BarChart3, TrendingUp, Users, Zap } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { DashboardHeader } from '@/components/dashboard-header'
import { Sidebar } from '@/components/sidebar'
import { MetricsCard } from '@/components/metrics-card'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function DashboardPage() {
  const router = useRouter()
  const { isAuthenticated, user } = useAuth()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/')
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated || !user) {
    return null
  }

  const handleMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* Sidebar */}
      <Sidebar isOpen={isMobileMenuOpen} />

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <DashboardHeader
          onMenuToggle={handleMenuToggle}
          isMobileMenuOpen={isMobileMenuOpen}
        />

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-muted/30 p-4 sm:p-6 lg:p-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">
              Welcome back, {user.fullName}!
            </h1>
            <p className="mt-2 text-muted-foreground">
              Here&apos;s what&apos;s happening with your account today.
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <MetricsCard
              title="Total Views"
              value="24,532"
              description="Last 30 days"
              icon={BarChart3}
              trend={{ value: 12, isPositive: true }}
            />
            <MetricsCard
              title="Engagement Rate"
              value="68%"
              description="Up from 65%"
              icon={TrendingUp}
              trend={{ value: 3, isPositive: true }}
            />
            <MetricsCard
              title="Total Followers"
              value="12,487"
              description="Active users"
              icon={Users}
              trend={{ value: 5, isPositive: true }}
            />
            <MetricsCard
              title="Performance"
              value="9.8/10"
              description="Excellent"
              icon={Zap}
              trend={{ value: 0.2, isPositive: true }}
            />
          </div>

          {/* Activity Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Your latest actions and updates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      title: 'Posted new article',
                      description: '&quot;Getting started with Next.js&quot;',
                      time: '2 hours ago',
                    },
                    {
                      title: 'Gained 150 new followers',
                      description: 'Your community is growing!',
                      time: '5 hours ago',
                    },
                    {
                      title: 'Updated profile information',
                      description: 'Your bio and social links',
                      time: '1 day ago',
                    },
                  ].map((activity, index) => (
                    <div key={index} className="flex gap-4 pb-4 border-b last:border-0 last:pb-0">
                      <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <div className="flex-1 space-y-1">
                        <p className="font-medium text-sm">{activity.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {activity.description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Account Status</p>
                  <p className="mt-1 text-lg font-semibold text-green-600">Active</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Member Since</p>
                  <p className="mt-1 text-lg font-semibold">Jan 2024</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Last Login</p>
                  <p className="mt-1 text-lg font-semibold">Today</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
