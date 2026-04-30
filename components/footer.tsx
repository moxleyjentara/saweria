import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-7xl px-6 py-8 md:px-12">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <nav className="flex flex-wrap items-center gap-2">
            <Button variant="link" asChild>
              <Link href="/">Home</Link>
            </Button>
            <Button variant="link" asChild>
              <Link href="/explore">Explore</Link>
            </Button>
            <Button variant="link" asChild>
              <Link href="/how-it-works">How it works</Link>
            </Button>
            <Button variant="link" asChild>
              <Link href="/terms">Terms</Link>
            </Button>
            <Button variant="link" asChild>
              <Link href="/privacy">Privacy</Link>
            </Button>
          </nav>
          <nav className="flex flex-wrap items-center gap-2">
            <Button variant="link" asChild>
              <Link href="https://x.com">X</Link>
            </Button>
            <Button variant="link" asChild>
              <Link href="https://instagram.com">Instagram</Link>
            </Button>
            <Button variant="link" asChild>
              <Link href="https://youtube.com">YouTube</Link>
            </Button>
            <Button variant="link" asChild>
              <Link href="https://github.com">GitHub</Link>
            </Button>
          </nav>
        </div>
        <Separator className="my-6" />
        <div className="flex flex-col items-center justify-center text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Saweria, LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
