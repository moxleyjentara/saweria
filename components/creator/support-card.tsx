"use client"

import * as React from "react"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

const supportSchema = z.object({
  amount: z.string().min(1, "Please select or enter an amount"),
  nickname: z.string().min(2, "Name must be at least 2 characters").max(50),
  email: z.string().email("Please enter a valid email address").optional().or(z.literal("")),
  message: z.string().max(500, "Message is too long").optional(),
})

type SupportFormValues = z.infer<typeof supportSchema>

export function SupportCard({ username }: { username: string }) {
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const form = useForm<SupportFormValues>({
    resolver: zodResolver(supportSchema),
    defaultValues: {
      amount: "5",
      nickname: "",
      email: "",
      message: "",
    },
    mode: "onChange",
  })

  // We need a custom way to handle the preset amount buttons vs custom amount input
  const watchAmount = form.watch("amount")
  const predefinedAmounts = ["5", "10", "20", "50", "100"]
  const isPredefined = predefinedAmounts.includes(watchAmount)

  async function onSubmit(data: SupportFormValues) {
    setIsSubmitting(true)
    
    // Simulate API Call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    console.log("Support data submitted:", data)
    alert(`Thank you for supporting ${username} with $${data.amount}!`)
    
    form.reset()
    setIsSubmitting(false)
  }

  return (
    <Card onContextMenu={(e) => e.stopPropagation()}>
      <CardHeader>
        <CardTitle className="text-xl font-bold">
          Support {username}
        </CardTitle>
        <CardDescription>
          Your contributions help me keep creating high-quality content.
        </CardDescription>
      </CardHeader>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6">
          <CardContent className="grid gap-6">
            
            {/* Amount Selection Area */}
            <div className="grid gap-3">
              <Label className="text-sm font-medium">Select Amount (USD)</Label>
              <div className="flex flex-wrap gap-2">
                {predefinedAmounts.map((amt) => (
                  <Button
                    key={amt}
                    type="button"
                    variant={watchAmount === amt ? "default" : "outline"}
                    onClick={() => {
                      form.setValue("amount", amt, { shouldValidate: true })
                    }}
                  >
                    ${amt}
                  </Button>
                ))}
              </div>

              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Custom Amount</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                        <Input 
                          type="number" 
                          placeholder="0.00" 
                          className="pl-7" 
                          {...field}
                          value={isPredefined ? "" : field.value}
                          onChange={(e) => {
                            field.onChange(e.target.value)
                          }}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Supporter Details Area */}
            <div className="grid gap-4">
              <FormField
                control={form.control}
                name="nickname"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Nickname" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email (Optional)</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="email@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message (Optional)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Say something nice..." 
                        className="min-h-[100px] resize-none"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

          </CardContent>
          <CardFooter>
            <Button 
              type="submit" 
              className="w-full" 
              disabled={isSubmitting}
            >
              {isSubmitting ? "Processing..." : `Support $${watchAmount || "0"}`}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  )
}
