import { products, solutions } from "./catalog";
export const publicRoutes = ["/", "/products", ...products.map(item => `/products/${item.slug}`), "/solutions", ...solutions.map(item => `/solutions/${item.slug}`), "/pricing", "/enterprise", "/contact-sales", "/resources", "/resources/guides", "/blog", "/templates", "/faq", "/about", "/contact", "/privacy", "/terms"];
