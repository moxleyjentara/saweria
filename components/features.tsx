import Link from "next/link"
import { ChevronRightIcon } from "lucide-react"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item"

export function Features() {
  const features = [
    {
      title: "QR Code Payments",
      description: "Accept donations effortlessly with a personalized QR code that fans can scan in seconds.",
      href: "/features/payments",
    },
    {
      title: "Stream Overlays",
      description: "Engage your audience with real-time alerts and beautiful overlays for your live streams.",
      href: "/features/overlays",
    },
    {
      title: "Digital Store",
      description: "Sell digital products, commissions, or exclusive content directly to your community.",
      href: "/features/store",
    },
    {
      title: "Leaderboard",
      description: "Recognize and reward your top supporters with real-time automated rankings.",
      href: "/features/leaderboard",
    },
    {
      title: "Media Share",
      description: "Allow your supporters to share their favorite clips and videos during your broadcast.",
      href: "/features/media",
    },
    {
      title: "Milestones",
      description: "Set and track funding goals for new equipment or special community projects.",
      href: "/features/milestones",
    },
  ]

  return (
    <section className="pt-12 pb-24 md:pt-16 md:pb-32">
      <div className="mx-auto max-w-5xl px-6 md:px-12">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Built for modern creators
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            A complete suite of tools to help you monetize your content and interact with your fans.
          </p>
        </div>
        <ItemGroup className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 mt-10">
          {features.map((feature, index) => (
            <Item key={index} variant="outline" asChild>
              <Link href={feature.href}>
                <ItemContent>
                  <ItemTitle className="text-base font-bold">{feature.title}</ItemTitle>
                  <ItemDescription className="line-clamp-none">
                    {feature.description}
                  </ItemDescription>
                </ItemContent>
                <ItemActions>
                  <ChevronRightIcon className="size-4 text-muted-foreground" />
                </ItemActions>
              </Link>
            </Item>
          ))}
        </ItemGroup>
      </div>
    </section>
  )
}
