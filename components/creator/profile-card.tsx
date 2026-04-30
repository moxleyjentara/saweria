"use client"

import * as React from "react"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Globe, MapPin, Calendar, Check, Pencil, Share2, Loader2 } from "lucide-react"

import { ProfileAvatar, ProfileAvatarBadge, ProfileAvatarImage, ProfileAvatarFallback } from "@/components/creator/profile-avatar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

const profileSchema = z.object({
  displayName: z.string().min(2, "Name must be at least 2 characters").max(50),
  bio: z.string().max(160, "Bio must be less than 160 characters").optional(),
  website: z.string()
    .refine(val => val === "" || /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/.test(val), {
      message: "Please enter a valid URL or domain",
    })
    .optional(),
  location: z.string().max(50).optional(),
})

type ProfileFormValues = z.infer<typeof profileSchema>

export interface ProfileData {
  displayName: string
  bio: string
  website: string
  location: string
  username: string
}

export function ProfileCard({ initialData }: { initialData: ProfileData }) {
  const [mounted, setMounted] = React.useState(false)
  const [isEditingProfile, setIsEditingProfile] = React.useState(false)
  const [isSharingProfile, setIsSharingProfile] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  
  const [profile, setProfile] = React.useState(initialData)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      displayName: profile.displayName,
      bio: profile.bio,
      website: profile.website,
      location: profile.location,
    },
    mode: "onChange",
  })

  // Ensure form matches latest saved profile when opened
  React.useEffect(() => {
    if (isEditingProfile) {
      form.reset({
        displayName: profile.displayName,
        bio: profile.bio,
        website: profile.website,
        location: profile.location,
      })
    }
  }, [isEditingProfile, profile, form])

  async function onSubmit(data: ProfileFormValues) {
    setIsSubmitting(true)
    
    // Simulate backend API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    setProfile({ ...profile, ...data })
    setIsEditingProfile(false)
    setIsSubmitting(false)
  }

  // Format website for display
  const displayWebsite = profile.website?.replace(/^https?:\/\//, '')

  return (
    <Card className="relative group" onContextMenu={(e) => e.stopPropagation()}>
      <div className="absolute top-4 right-4 flex gap-1">
        
        {/* Edit Profile Dialog */}
        <Dialog open={isEditingProfile} onOpenChange={setIsEditingProfile}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
              <Pencil className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <DialogHeader>
                  <DialogTitle>Edit Profile</DialogTitle>
                  <DialogDescription>
                    Update your public profile information here.
                  </DialogDescription>
                </DialogHeader>
                
                <div className="grid gap-4 py-4">
                  <FormField
                    control={form.control}
                    name="displayName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Display Name</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="bio"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Bio</FormLabel>
                        <FormControl>
                          <Textarea 
                            className="min-h-[100px] resize-none"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="website"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Website</FormLabel>
                        <FormControl>
                          <Input placeholder="example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Location</FormLabel>
                        <FormControl>
                          <Input placeholder="Jakarta, Indonesia" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <DialogFooter className="gap-2">
                  <DialogClose asChild>
                    <Button type="button" variant="outline" disabled={isSubmitting}>
                      Cancel
                    </Button>
                  </DialogClose>
                  <Button type="submit" className="font-bold" disabled={isSubmitting}>
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isSubmitting ? "Saving..." : "Save Changes"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>

        {/* Share Profile Dialog */}
        <Dialog 
          open={isSharingProfile} 
          onOpenChange={(open) => {
            setIsSharingProfile(open)
            if (open && mounted) {
              navigator.clipboard.writeText(window.location.href)
            }
          }}
        >
          <DialogTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Share profile</DialogTitle>
              <DialogDescription>
                Profile link has been copied to your clipboard.
              </DialogDescription>
            </DialogHeader>
            <div className="flex items-center gap-2 py-4">
              <div className="grid flex-1 gap-2">
                <Label htmlFor="link" className="sr-only">
                  Link
                </Label>
                <Input
                  id="link"
                  value={mounted ? window.location.href : ""}
                  readOnly
                />
              </div>
            </div>
            <DialogFooter className="sm:justify-start">
              <DialogClose asChild>
                <Button type="button">
                  Close
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <CardHeader className="flex flex-row items-center gap-4">
        <ProfileAvatar size="xl">
          <ProfileAvatarImage src="https://github.com/shadcn.png" />
          <ProfileAvatarFallback>CN</ProfileAvatarFallback>
          <ProfileAvatarBadge>
            <Check className="size-3" strokeWidth={4} />
          </ProfileAvatarBadge>
        </ProfileAvatar>
        <div className="flex flex-col min-w-0">
          <CardTitle className="text-xl font-bold tracking-tight truncate leading-tight">
            {profile.displayName}
          </CardTitle>
          <CardDescription className="font-medium">
            @{profile.username}
          </CardDescription>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {profile.bio}
        </p>
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          {displayWebsite && (
            <a
              href={profile.website?.startsWith('http') ? profile.website : `https://${profile.website}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-foreground transition-colors w-fit"
            >
              <Globe className="h-4 w-4" />
              <span className="truncate">{displayWebsite}</span>
            </a>
          )}
          {profile.location && (
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>{profile.location}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>Joined April 2024</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
