type NavLink = {
  name: string
  path: string
  requireAdmin?: boolean
}

export const menuLink: NavLink[] = [
  { path: "/", name: "หน้าหลัก" },
  { path: "/ai", name: "Ai" },
]