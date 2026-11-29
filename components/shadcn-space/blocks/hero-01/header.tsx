"use client"

import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { Globe, Mail, Menu, MessageCircle, X } from "lucide-react"
import { cn } from "cn"

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import CtaButton from "./cta-button"
import Logo from "./logo"

export type NavigationSection = {
  title: string
  href: string
  isActive?: boolean
}

type HeaderProps = {
  navigationData: NavigationSection[]
  className?: string
}

const contactLinks = [
  { label: "E-mail", href: "#contato", icon: Mail },
  { label: "WhatsApp", href: "#contato", icon: MessageCircle },
  { label: "Site", href: "#inicio", icon: Globe },
]

export default function Header({ navigationData, className }: HeaderProps) {
  const [sticky, setSticky] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY >= 50)
    const onResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
    }
  }, [])

  return (
    <motion.header
      initial={{ opacity: 0, y: -32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className={cn(
        "sticky inset-x-0 top-0 z-50 flex h-20 items-center justify-center px-4",
        className
      )}
    >
      <div
        className={cn(
          "flex h-fit w-full max-w-6xl items-center justify-between gap-3.5 border transition-all duration-500 lg:gap-6",
          sticky
            ? "rounded-full border-border bg-background/60 p-2.5 shadow-2xl shadow-primary/10 backdrop-blur-lg"
            : "border-transparent bg-transparent"
        )}
      >
        <a href="#inicio" aria-label="RoiGo, início">
          <Logo />
        </a>

        {/* Navegação desktop */}
        <NavigationMenu className="rounded-full bg-muted p-0.5 max-lg:hidden">
          <NavigationMenuList className="flex gap-0">
            {navigationData.map((item) => (
              <NavigationMenuItem key={item.title}>
                <NavigationMenuLink
                  href={item.href}
                  active={item.isActive}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium tracking-normal text-muted-foreground outline outline-transparent transition hover:bg-background hover:text-foreground hover:shadow-xs hover:outline-border",
                    item.isActive && "bg-background text-foreground"
                  )}
                >
                  {item.title}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex gap-4">
          <CtaButton className="hidden lg:flex">Vamos conversar</CtaButton>

          {/* Menu mobile */}
          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger className="block cursor-pointer rounded-full border border-border p-2">
                <Menu className="size-5" />
                <span className="sr-only">Abrir menu</span>
              </SheetTrigger>

              <SheetContent
                showCloseButton={false}
                side="right"
                className="w-full gap-0 border-l-0 p-0 sm:w-96"
              >
                <div className="flex items-center justify-between p-6">
                  <Logo />
                  <SheetClose className="block cursor-pointer rounded-full border border-border p-2.5">
                    <X className="size-4" />
                    <span className="sr-only">Fechar menu</span>
                  </SheetClose>
                </div>

                <div className="flex flex-1 flex-col gap-12 overflow-y-auto px-6 pb-6">
                  <div className="flex flex-col gap-8">
                    <SheetTitle className="sr-only">Menu</SheetTitle>
                    <nav aria-label="Menu principal">
                      <ul className="flex flex-col items-start gap-3">
                        {navigationData.map((item) => (
                          <li key={item.title}>
                            <a
                              href={item.href}
                              onClick={() => setIsOpen(false)}
                              aria-current={item.isActive ? "page" : undefined}
                              className={cn(
                                "group/nav flex items-center text-2xl font-semibold tracking-tight transition-all",
                                item.isActive
                                  ? "text-primary"
                                  : "text-muted-foreground hover:translate-x-2 hover:text-foreground"
                              )}
                            >
                              <span
                                className={cn(
                                  "h-0.5 overflow-hidden bg-primary transition-all duration-300",
                                  item.isActive
                                    ? "mr-2 w-4 opacity-100"
                                    : "w-0 opacity-0 group-hover/nav:mr-2 group-hover/nav:w-4 group-hover/nav:opacity-100"
                                )}
                              />
                              {item.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </nav>

                    <CtaButton>Vamos conversar</CtaButton>
                  </div>

                  <div className="mt-auto flex flex-col gap-4">
                    <div className="flex gap-3">
                      {contactLinks.map(({ label, href, icon: Icon }) => (
                        <a
                          key={label}
                          href={href}
                          aria-label={label}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center justify-center rounded-full p-3 shadow-xs outline outline-border transition hover:bg-muted"
                        >
                          <Icon className="size-4" />
                        </a>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      © {new Date().getFullYear()} RoiGo
                    </p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
