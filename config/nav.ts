import type { Role } from "@/types/roles"
import type { PermissionKey } from "@/lib/permissions"
import type { MessageKey } from "@/i18n/translate"

export interface NavItem {
  title: string
  href: string
}

export const mainNav: NavItem[] = [
  { title: "Accueil", href: "/" },
  { title: "Produits", href: "/products" },
  { title: "Collections", href: "/collections" },
]

/**
 * Fixed marketplace rail. Items from the admin-managed header menu are
 * appended after these — see `MarketplaceHeader`.
 */
export const marketplaceNav: Array<{ key: MessageKey; href: string }> = [
  { key: "shell.nav.categories", href: "/categories" },
  { key: "shell.nav.stores", href: "/#boutiques" },
  { key: "shell.nav.deals", href: "/products?onSale=1" },
  { key: "shell.nav.newArrivals", href: "/products?sort=createdAt_desc" },
  { key: "shell.nav.bestSellers", href: "/products?sort=popularity_desc" },
]

export const adminNav: Array<
  NavItem & {
    minimumRole: Role
    permission: PermissionKey
    /** Menu heading; entries of a group follow each other. */
    group?: string
  }
> = [
  {
    title: "Tableau de bord",
    href: "/admin",
    minimumRole: "staff",
    permission: "dashboard",
  },
  {
    title: "Commandes",
    href: "/admin/orders",
    minimumRole: "staff",
    permission: "orders",
    group: "Ventes",
  },
  {
    title: "Retours",
    href: "/admin/returns",
    minimumRole: "staff",
    permission: "returns",
    group: "Ventes",
  },
  {
    title: "Clients",
    href: "/admin/customers",
    minimumRole: "staff",
    permission: "customers",
    group: "Ventes",
  },
  {
    title: "Coupons",
    href: "/admin/coupons",
    minimumRole: "staff",
    permission: "coupons",
    group: "Ventes",
  },
  {
    title: "Produits",
    href: "/admin/products",
    minimumRole: "staff",
    permission: "products",
    group: "Catalogue",
  },
  {
    title: "Catégories",
    href: "/admin/categories",
    minimumRole: "staff",
    permission: "categories",
    group: "Catalogue",
  },
  {
    title: "Collections",
    href: "/admin/collections",
    minimumRole: "staff",
    permission: "collections",
    group: "Catalogue",
  },
  {
    title: "Marques",
    href: "/admin/brands",
    minimumRole: "staff",
    permission: "brands",
    group: "Catalogue",
  },
  {
    title: "Stock",
    href: "/admin/stock",
    minimumRole: "staff",
    permission: "stock",
    group: "Stock",
  },
  {
    title: "Inventaire",
    href: "/admin/inventory",
    minimumRole: "staff",
    permission: "inventory",
    group: "Stock",
  },
  {
    title: "Fournisseurs",
    href: "/admin/suppliers",
    minimumRole: "staff",
    permission: "suppliers",
    group: "Stock",
  },
  {
    title: "Arrivages",
    href: "/admin/shipments",
    minimumRole: "staff",
    permission: "shipments",
    group: "Stock",
  },
  {
    title: "Vendeurs",
    href: "/admin/sellers",
    minimumRole: "admin",
    permission: "sellers",
    group: "Marketplace",
  },
  {
    title: "Bannières",
    href: "/admin/settings/banners",
    minimumRole: "staff",
    permission: "banners",
    group: "Contenu",
  },
  {
    title: "Page d'accueil",
    href: "/admin/settings/homepage",
    minimumRole: "staff",
    permission: "homepage",
    group: "Contenu",
  },
  {
    title: "Contenu du site",
    href: "/admin/content",
    minimumRole: "staff",
    permission: "content",
    group: "Contenu",
  },
  {
    title: "Menus",
    href: "/admin/menus",
    minimumRole: "staff",
    permission: "menus",
    group: "Contenu",
  },
  {
    title: "Médiathèque",
    href: "/admin/media",
    minimumRole: "staff",
    permission: "media",
    group: "Contenu",
  },
  {
    title: "Paramètres boutique",
    href: "/admin/settings/store",
    minimumRole: "admin",
    permission: "settingsStore",
    group: "Réglages",
  },
  {
    title: "Paramètres e-commerce",
    href: "/admin/settings/ecommerce",
    minimumRole: "admin",
    permission: "settingsEcommerce",
    group: "Réglages",
  },
  {
    title: "Utilisateurs",
    href: "/admin/users",
    minimumRole: "admin",
    permission: "users",
    group: "Réglages",
  },
  {
    title: "Journal",
    href: "/admin/logs",
    minimumRole: "staff",
    permission: "logs",
    group: "Réglages",
  },
]
