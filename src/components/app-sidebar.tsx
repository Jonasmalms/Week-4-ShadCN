"use client"

import type { StaticImageData } from "next/image"
import Link from "next/link"
import homeIcon from "../../Assets/Sidebar_icons/icon/home.svg"
import walletIcon from "../../Assets/Sidebar_icons/icon/wallet.svg"
import listIcon from "../../Assets/Sidebar_icons/icon/list.svg"
import usersIcon from "../../Assets/Sidebar_icons/icon/users.svg"
import chartIcon from "../../Assets/Sidebar_icons/icon/chart.svg"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const SIDEBAR_ICON_CLASS = "h-6 w-6 min-h-6 min-w-6 shrink-0 !h-6 !w-6"

function SidebarIcon({ src }: { src: StaticImageData }) {
  return (
    <span
      aria-hidden
      className={`${SIDEBAR_ICON_CLASS} bg-current`}
      style={{
        width: 24,
        height: 24,
        WebkitMaskImage: `url(${src.src})`,
        maskImage: `url(${src.src})`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        maskMode: "alpha",
      }}
    />
  )
}

function PaymentsIcon() {
  return (
    <svg
      aria-hidden
      width={24}
      height={24}
      className={SIDEBAR_ICON_CLASS}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.99997 4H11.586L3.29297 12.293L4.70697 13.707L13 5.414V9H15V3.01C15 2.74213 14.8936 2.48523 14.7041 2.29582C14.5147 2.10641 14.2578 2 13.99 2H7.99997V4ZM11 18.586L19.293 10.293L20.707 11.707L12.414 20H16V22H10.01C9.7421 22 9.4852 21.8936 9.29579 21.7042C9.10638 21.5148 8.99997 21.2579 8.99997 20.99V15H11V18.586Z"
        fill="currentColor"
      />
    </svg>
  )
}

const NAV_ITEMS: {
  label: string
  href: string
  icon?: StaticImageData
  isActive?: boolean
}[] = [
  { label: "Home", href: "/", icon: homeIcon, isActive: true },
  { label: "Cards", href: "/", icon: walletIcon },
  { label: "Transactions", href: "/", icon: listIcon },
  { label: "Payments", href: "/" },
  { label: "Recipients", href: "/", icon: usersIcon },
  { label: "Insights", href: "/", icon: chartIcon },
]

/**
 * DESIGNER NOTE: Wise-style app sidebar (left navigation)
 * — Flat list only: Home, Cards, Transactions, Payments, Recipients, Insights (no sub-navigation).
 * — Icons live in Assets/Sidebar_icons. To restyle: edit className on Sidebar, or override --sidebar-* in globals.css.
 */
export function AppSidebar() {
  return (
    <Sidebar className="border-0">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {NAV_ITEMS.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton asChild isActive={item.isActive}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-3 [&>svg]:!h-6 [&>svg]:!w-6"
                    >
                      {item.icon ? (
                        <SidebarIcon src={item.icon} />
                      ) : (
                        <PaymentsIcon />
                      )}
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
