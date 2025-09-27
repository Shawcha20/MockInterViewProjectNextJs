"use client"
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React from "react";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import Image from "next/image";
const formSchema = z.object({
    username: z.string().min(2).max(50),
});

export default function AuthForm({ type }: { type: string }) {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            username: "",
        },
    });

    const onSubmit = (data: z.infer<typeof formSchema>) => {
        console.log("Form submitted:", data);<Image 
  src="/logo.svg" 
  alt="this is primary logo" 
  width={40} 
  height={40} 
/>

    };

    return (
        <div>
            <h1>this is auth type: {type}</h1>
            <div className="card-border lg:min-w-[566px] p-5">
                <div className="p-14 card flex flex-col ">
                    <div className="flex items-center gap-2 text-2xl justify-center">
                        <Image
                            src="logo.svg" alt="this is primary logo" width={40} height={40}
                        />

                        <h1>Prepwise</h1>
                    </div>
                </div>
                <Form {...form} >
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                            control={form.control}
                            name="username"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>UserName</FormLabel>
                                    <FormControl>
                                        <Input placeholder="here is your input" {...field} />
                                    </FormControl>
                                    <FormDescription>
                                        This is your public display name
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit">Submit</Button>
                    </form>
                </Form>
            </div>
        </div>
    );
}
