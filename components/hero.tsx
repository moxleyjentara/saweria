import Link from "next/link"
import { Button } from "@/components/ui/button"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarGroup,
} from "@/components/ui/avatar"

export function Hero() {
  return (
    <section className="relative pt-24 pb-12 md:pt-32 md:pb-16 overflow-hidden">
      {/* Modern Pure CSS Background - Dots Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]" />
      </div>
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Support your favorite <br className="hidden sm:inline" />
            creators with <span className="text-primary">Saweria</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            The simplest way for fans to support your work.
            Accept donations, sell digital products, and build your community
            with zero hassle.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            <Button size="lg" asChild>
              <Link href="/signup">Start for free</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/explore">Explore creators</Link>
            </Button>
          </div>
          <div className="mt-12 flex items-center gap-4">
            <AvatarGroup>
              {[
                { name: "John Doe", initial: "JD" },
                { name: "Alice Smith", initial: "AS" },
                { name: "Michael King", initial: "MK" },
                { name: "Sarah Johnson", initial: "SJ" },
                { name: "David Wilson", initial: "DW" },
              ].map((creator, i) => (
                <Avatar key={i}>
                  <AvatarImage src={`https://i.pravatar.cc/150?u=${i + 10}`} alt={creator.name} />
                  <AvatarFallback>{creator.initial}</AvatarFallback>
                </Avatar>
              ))}
            </AvatarGroup>
            <p className="text-sm font-medium text-muted-foreground">
              Joined by 10,000+ creators
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
