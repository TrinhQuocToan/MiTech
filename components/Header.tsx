'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 20)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const nav = [
        { label: 'Trang chủ', href: '/' },
        { label: 'Giới thiệu', href: '/about' },
        { label: 'Dịch vụ', href: '/services', hasDropdown: false },
        { label: 'Dự án', href: '/projects' },

    ]

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300
                ${isScrolled
                    ? 'bg-white/95 backdrop-blur-md shadow-xl border-b border-slate-200'
                    : 'bg-white/90 backdrop-blur-sm'
                }`}
        >
            <nav className="container mx-auto h-20 flex items-center justify-between px-6 lg:px-8">
                {/* Logo */}
                <Link href="/" className="flex items-center z-10">
                    <Image
                        src="/logox.png"
                        alt="MiTech Logo"
                        width={260}
                        height={86}
                        priority
                        className="h-16 lg:h-20 w-auto object-contain"
                    />
                    <span className="
                        inline-block
                        text-xl lg:text-2xl font-extrabold
                        tracking-wide
                        -skew-x-6
                        transition-all duration-300
                        hover:skew-x-0
                    ">
                        <span className="
                            bg-gradient-to-r from-cyan-400 to-blue-600
                            bg-clip-text text-transparent
                            drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]
                        ">
                            M
                        </span>
                        <span className="
                            bg-gradient-to-r from-sky-400 to-blue-500
                            bg-clip-text text-transparent
                        ">
                            iTech
                        </span>
                    </span>





                </Link>


                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center gap-6">
                    {nav.map((item) => (
                        <Button
                            key={item.label}
                            variant="ghost"
                            asChild
                            className="text-base font-medium text-slate-700 hover:text-cyan-500 hover:bg-slate-100"
                        >
                            <Link href={item.href}>
                                {item.label}
                                {item.hasDropdown && <ChevronDown className="ml-1 h-4 w-4 opacity-60" />}
                            </Link>
                        </Button>
                    ))}
                </div>

                {/* CTA Button - Desktop */}
                <div className="hidden lg:flex items-center">
                    <Button
                        asChild
                        className="
                        !px-5 !py-2.5
                        h-auto
                        text-base font-semibold
                        bg-gradient-to-r from-cyan-400 to-blue-500
                        hover:from-cyan-500 hover:to-blue-600
                        rounded-md
                        transition-all duration-300
                    "
                    >
                        <Link href="/contact">Bắt đầu ngay</Link>
                    </Button>
                </div>



                {/* Mobile Button */}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setOpen(!open)}
                    className="lg:hidden text-slate-700"
                    aria-label="Toggle menu"
                >
                    {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </Button>
            </nav>

            {/* Mobile Menu */}
            {open && (
                <div className="lg:hidden border-t border-slate-200 bg-white backdrop-blur-xl shadow-lg">
                    <div className="container mx-auto px-6 py-6">
                        <div className="flex flex-col gap-2">
                            {nav.map((item) => (
                                <Button
                                    key={item.label}
                                    variant="ghost"
                                    asChild
                                    className="justify-between text-slate-700 hover:bg-slate-100 hover:text-cyan-500"
                                    onClick={() => setOpen(false)}
                                >
                                    <Link href={item.href}>
                                        {item.label}
                                        {item.hasDropdown && <ChevronDown className="h-4 w-4" />}
                                    </Link>
                                </Button>
                            ))}
                        </div>

                        <Button
                            asChild
                            className="mt-6 w-full bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600"
                            onClick={() => setOpen(false)}
                        >
                            <Link href="/contact">Bắt đầu ngay</Link>
                        </Button>
                    </div>
                </div>
            )}
        </header>
    )
}
