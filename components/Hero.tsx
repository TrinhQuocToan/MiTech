'use client'

import { Hero as HeroType } from '@/types'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Sparkles } from 'lucide-react'

interface HeroProps {
    data?: HeroType
}

export default function Hero({ data }: HeroProps) {
    const defaultData: HeroType = {
        headline: 'Giải pháp công nghệ tiên tiến cho doanh nghiệp',
        subheadline: 'Chúng tôi cung cấp các giải pháp công nghệ đột phá, giúp doanh nghiệp tăng trưởng bền vững và bứt phá trong kỷ nguyên số.',
        primaryCtaText: 'Khám phá giải pháp',
        primaryCtaLink: '/services',
        secondaryCtaText: 'Tìm hiểu thêm',
        secondaryCtaLink: '/about',
    }

    const heroData = data || defaultData

    return (
        <section
            id="hero"
            className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden pt-20"
        >
            {/* Background Image - Full Cover */}
            <div className="absolute inset-0 -z-10">
                <Image
                    src="/hero.png"
                    alt="MiTech Background"
                    fill
                    className="object-cover"
                    priority
                    quality={100}
                />
            </div>


            {/* Decorative blobs */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/5 w-[420px] h-[420px] bg-purple-600/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 right-1/4 w-[360px] h-[360px] bg-cyan-500/20 rounded-full blur-[120px]" />
            </div>

            {/* Content */}
            <div className="container relative z-10 px-6 py-20 md:py-32">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-10 flex justify-center"
                    >
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-2 text-sm font-medium text-white/80 backdrop-blur">
                            <Sparkles size={16} className="text-yellow-400" />
                            Đối tác công nghệ đáng tin cậy
                        </span>
                    </motion.div>

                    {/* Main Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                        className="mb-12 text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
                    >
                        {heroData.headline}{' '}
                        <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                            B2B
                        </span>
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="mb-12 text-lg md:text-xl text-white/85 leading-relaxed max-w-2xl mx-auto"
                    >
                        {heroData.subheadline}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.45 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <Button
                            asChild
                            size="lg"
                            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-lg shadow-cyan-500/40 hover:shadow-cyan-500/60 transition-all text-lg px-8"
                        >
                            <Link href={heroData.primaryCtaLink || '/services'}>
                                {heroData.primaryCtaText || 'Khám phá giải pháp'}
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur text-lg px-8"
                        >
                            <Link href={heroData.secondaryCtaLink || '/about'}>
                                {heroData.secondaryCtaText || 'Tìm hiểu thêm'}
                            </Link>
                        </Button>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 text-sm"
                >
                    <span>Cuộn xuống</span>
                    <div className="w-6 h-10 border-2 border-white/40 rounded-full relative">
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1 h-2 bg-white/60 rounded-full animate-bounce" />
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
