"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type Status = "loading" | "loaded" | "error"

const ProfileAvatarContext = React.createContext<{
  status: Status
  setStatus: React.Dispatch<React.SetStateAction<Status>>
}>({ status: "loading", setStatus: () => { } })

interface ProfileAvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "xl" | "2xl"
}

const ProfileAvatar = React.forwardRef<HTMLDivElement, ProfileAvatarProps>(
  ({ className, size = "md", children, ...props }, ref) => {
    const [status, setStatus] = React.useState<Status>("loading")

    const sizeClasses = {
      sm: "size-8",
      md: "size-10",
      lg: "size-12",
      xl: "size-16",
      "2xl": "size-20",
    }

    return (
      <ProfileAvatarContext.Provider value={{ status, setStatus }}>
        <div
          ref={ref}
          className={cn(
            "relative inline-flex shrink-0 rounded-full",
            sizeClasses[size],
            className
          )}
          {...props}
        >
          {children}
        </div>
      </ProfileAvatarContext.Provider>
    )
  }
)
ProfileAvatar.displayName = "ProfileAvatar"

interface ProfileAvatarImageProps extends React.ImgHTMLAttributes<HTMLImageElement> { }

const ProfileAvatarImage = React.forwardRef<HTMLImageElement, ProfileAvatarImageProps>(
  ({ className, src, alt, ...props }, ref) => {
    const { status, setStatus } = React.useContext(ProfileAvatarContext)

    React.useEffect(() => {
      if (!src) {
        setStatus("error")
      } else {
        setStatus("loading")
      }
    }, [src, setStatus])

    if (status === "error") return null

    return (
      <img
        ref={ref}
        src={src}
        alt={alt}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={cn("aspect-square h-full w-full rounded-full object-cover", className)}
        style={{ display: status === "loaded" ? "block" : "none" }}
        {...props}
      />
    )
  }
)
ProfileAvatarImage.displayName = "ProfileAvatarImage"

const ProfileAvatarFallback = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { status } = React.useContext(ProfileAvatarContext)

    if (status === "loaded") return null

    return (
      <div
        ref={ref}
        className={cn(
          "flex h-full w-full items-center justify-center rounded-full bg-muted text-sm font-medium text-muted-foreground",
          className
        )}
        {...props}
      />
    )
  }
)
ProfileAvatarFallback.displayName = "ProfileAvatarFallback"

const ProfileAvatarBadge = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "absolute -bottom-0.5 -right-0.5 z-10 flex items-center justify-center rounded-full bg-background p-0.5 shadow-sm",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-center rounded-full bg-primary p-1 text-primary-foreground">
          {children}
        </div>
      </div>
    )
  }
)
ProfileAvatarBadge.displayName = "ProfileAvatarBadge"

export { ProfileAvatar, ProfileAvatarImage, ProfileAvatarFallback, ProfileAvatarBadge }
