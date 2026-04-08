'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from './ui/breadcrumb'

export const BreadcrumbHeader = () => {
  const path = usePathname()
  const paths = path === '/' ? [''] : path.split('/').filter(Boolean)
  return (
    <div className="flex-start flex items-center">
      <Breadcrumb>
        <BreadcrumbList>
          {paths.map((path, index) => {
            return (
              <React.Fragment key={index}>
                <BreadcrumbItem key={path}>
                  <BreadcrumbLink className="capitalize" href={`/${path}`}>
                    {path === '' ? 'home' : path}
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </React.Fragment>
            )
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  )
}
