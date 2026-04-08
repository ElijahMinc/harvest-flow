import { BreadcrumbHeader } from '@/components/BreadcrumbHeader'
import { DesktopSidebar } from '@/components/DesktopSidebar'
import { ThemeModeToggle } from '@/components/ThemeModeToggle'
import { Separator } from '@/components/ui/separator'
import { Show, UserButton } from '@clerk/nextjs'
import React from 'react'

function layout({ children }: React.PropsWithChildren) {
  return (
    <div className="flex h-screen">
      <DesktopSidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <header className="container flex h-[50px] items-center justify-between px-6 py-4">
          <BreadcrumbHeader />
          <div className="flex items-center gap-1">
            <ThemeModeToggle />
            <Show when="signed-in">
              <UserButton />
            </Show>
          </div>
        </header>
        <Separator />
        <div className="overflow-auto">
          <div className="text-accent-foreground container flex flex-1 py-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default layout
