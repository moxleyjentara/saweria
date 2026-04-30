"use client"

import * as React from "react"
import { use } from "react"
import { ProfileCard } from "@/components/creator/profile-card"
import { SupportCard } from "@/components/creator/support-card"
import { WidgetManager, WidgetData, WidgetManagerRef } from "@/components/creator/widget-manager"
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem } from "@/components/ui/context-menu"

export default function CreatorPage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = use(params)
  const widgetManagerRef = React.useRef<WidgetManagerRef>(null)
  
  // Initial Mock Data (In a real app, this would be fetched from the server/database based on 'username')
  const initialProfile = {
    username: username,
    displayName: "Creator Name",
    bio: "Digital Artist & Streamer creating cool things daily. Thank you for your support! ✨",
    website: "example.com",
    location: "Jakarta, Indonesia"
  }

  const initialWidgets: WidgetData[] = [
    {
      id: "socials",
      type: "links",
      title: "Social Media",
      description: "Find me on these platforms.",
      data: [
        { title: "Twitter", url: "https://twitter.com", description: "@creator" },
        { title: "Instagram", url: "https://instagram.com", description: "Daily life" },
      ],
    },
    {
      id: "projects",
      type: "links",
      title: "My Projects",
      description: "Things I've built recently.",
      data: [
        { title: "Portfolio", url: "https://example.com", description: "My work" },
        { title: "Open Source", url: "https://github.com", description: "GitHub projects" },
      ],
    },
  ]

  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div className="w-full bg-background min-h-screen py-10 md:py-16">
          <style jsx global>{`
            /* Hide spinners for number inputs */
            input::-webkit-outer-spin-button,
            input::-webkit-inner-spin-button {
              -webkit-appearance: none;
              margin: 0;
            }
            input[type=number] {
              -moz-appearance: textfield;
            }
          `}</style>
          
          <div className="mx-auto max-w-5xl px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              
              {/* Left Side Column - Profile & Support */}
              <div className="space-y-6">
                <ProfileCard initialData={initialProfile} />
                <SupportCard username={username} />
              </div>

              {/* Right Side Column - Dynamic Bento Widgets */}
              <div className="space-y-6">
                <WidgetManager ref={widgetManagerRef} initialWidgets={initialWidgets} />
              </div>

            </div>
          </div>
        </div>
      </ContextMenuTrigger>
      
      {/* Global Context Menu (Disabled on Cards via stopPropagation) */}
      <ContextMenuContent className="w-64">
        <ContextMenuItem>
          Customize Layout
        </ContextMenuItem>
        <ContextMenuItem onClick={() => widgetManagerRef.current?.addNewWidget()}>
          Add New Widget
        </ContextMenuItem>
        <ContextMenuItem>
          Page Settings
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}