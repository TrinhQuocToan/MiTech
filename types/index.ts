export interface Hero {
    title?: string
    headline?: string
    tagline?: string
    subheadline?: string
    description?: string
    primaryCtaText: string
    primaryCtaLink?: string
    secondaryCtaText?: string
    secondaryCtaLink?: string
    backgroundImage?: any
}

export interface About {
    title: string
    description: any[]
    mission?: string
    vision?: string
    statistics?: Array<{
        label: string
        value: string
        suffix?: string
    }>
    image?: any
}

export interface Service {
    _id: string
    title: string
    description: string
    icon?: string
    features?: string[]
    order: number
}

export interface CaseStudy {
    _id: string
    title: string
    client: string
    description: string
    challenge?: string
    solution?: string
    results?: string[]
    technologies?: string[]
    image: any
    featured: boolean
    order: number
}

export interface Contact {
    email: string
    phone: string
    address?: string
    socialLinks?: {
        linkedin?: string
        facebook?: string
        twitter?: string
        github?: string
    }
    ctaTitle?: string
    ctaDescription?: string
    ctaButtonText?: string
}

export interface SiteSettings {
    companyName: string
    logo?: any
    favicon?: any
    siteTitle: string
    siteDescription: string
    keywords?: string[]
    ogImage?: any
}
