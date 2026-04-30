import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Camera, MessageSquare, Globe } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export default function CreatorPage({ params }: { params: { username: string } }) {
  const username = params.username || "creator"

  return (
    <div className="relative min-h-screen">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 pt-12 pb-24 md:pt-16 md:pb-32">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:items-start">
          {/* Left Column: Profile Info */}
          <div className="md:col-span-1 space-y-8">
            <div className="flex flex-col items-center text-center md:items-start md:text-left gap-6">
              <Avatar className="h-24 w-24 md:h-32 md:w-32 shadow-sm">
                <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop" />
                <AvatarFallback>CR</AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Creator Name</h1>
                <p className="text-primary font-semibold text-lg italic">@{username}</p>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Digital Artist & Streamer creating cool things daily. Thank you for your support! ✨
              </p>
              
              <Separator className="w-12 md:w-full" />
              
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <Camera className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <MessageSquare className="h-5 w-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <Globe className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interaction Form (Modern Paper Style) */}
          <div className="md:col-span-2">
            <div className="rounded-3xl bg-muted/30 p-1 md:p-8 border border-border/50 backdrop-blur-sm">
              <Tabs defaultValue="support" className="w-full">
                <TabsList className="w-full justify-start rounded-none bg-transparent h-auto p-0 gap-8 mb-8">
                  <TabsTrigger 
                    value="support" 
                    className="bg-transparent px-0 py-2 text-lg font-semibold rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                  >
                    Support
                  </TabsTrigger>
                  <TabsTrigger 
                    value="store" 
                    className="bg-transparent px-0 py-2 text-lg font-semibold rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                  >
                    Store
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="support" className="mt-0 space-y-8">
                  <div className="space-y-4">
                    <Label className="text-lg font-bold">Select Support Amount</Label>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {[10000, 25000, 50000, 100000, 250000, 500000].map((amt) => (
                        <Button key={amt} variant="outline" className="h-12 text-base border-border/60 hover:border-primary hover:bg-primary/5 transition-all bg-background/50">
                          {amt.toLocaleString('id-ID')}
                        </Button>
                      ))}
                    </div>
                    <div className="relative mt-2">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">Rp</span>
                      <Input type="number" className="pl-12 h-14 text-xl font-bold bg-background/50" placeholder="Custom amount" />
                    </div>
                  </div>

                  <Separator />

                  <div className="grid gap-6">
                    <div className="grid gap-3">
                      <Label htmlFor="nickname" className="font-semibold">Your Name</Label>
                      <Input id="nickname" placeholder="Nickname" className="h-12 bg-background/50" />
                    </div>
                    <div className="grid gap-3">
                      <Label htmlFor="message" className="font-semibold">Message (Optional)</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Say something nice..." 
                        className="min-h-[140px] resize-none bg-background/50 p-4" 
                      />
                    </div>
                  </div>

                  <Button className="w-full h-14 text-xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                    Support {username}
                  </Button>
                </TabsContent>

                <TabsContent value="store" className="mt-0">
                  <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                    <p className="text-lg">No digital products found.</p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
