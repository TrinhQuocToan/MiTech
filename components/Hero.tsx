'use client'

import { Hero as HeroType } from '@/types'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

interface HeroProps {
    data?: HeroType
}

export default function Hero({ data }: HeroProps) {
    const defaultData: HeroType = {
        headline: 'Giải pháp công nghệ tiên tiến cho doanh nghiệp',
        subheadline:
            'Chúng tôi cung cấp giải pháp phần mềm & chuyển đổi số giúp doanh nghiệp tăng trưởng bền vững, tối ưu vận hành và nâng cao trải nghiệm khách hàng.',
        primaryCtaText: 'Khám phá giải pháp',
        primaryCtaLink: '/services',
        secondaryCtaText: 'Tìm hiểu thêm',
        secondaryCtaLink: '/about',
    }

    const heroData = data || defaultData

    const features = [
        'Tư vấn & phát triển phần mềm',
        'Chuyển đổi số doanh nghiệp',
        'Hỗ trợ & bảo trì 24/7'
    ]

    return (
        <section className="hero">
            {/* Background */}
            <div className="hero__bg">
                <Image
                    src="/banner1.jpg"
                    alt="MiTech Background"
                    fill
                    className="hero__bgImage"
                    priority
                    quality={90}
                    sizes="100vw"
                />
                <div className="hero__overlay" />
            </div>

            {/* Decorative Elements */}
            <div className="hero__decorations">
                <div className="hero__blob hero__blob--1" />
                <div className="hero__blob hero__blob--2" />
            </div>

            {/* Content */}
            <div className="container hero__container">
                <div className="hero__content">
                    {/* Text Content */}
                    <div className="hero__text">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="hero__badge">
                                ✨ Đối tác công nghệ đáng tin cậy
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="hero__title"
                        >
                            {heroData.headline}{' '}
                            <span className="hero__titleGradient">B2B</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="hero__description"
                        >
                            {heroData.subheadline}
                        </motion.p>

                        {/* Features List */}
                        <motion.ul
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="hero__features"
                        >
                            {features.map((feature, index) => (
                                <li key={index} className="hero__feature">
                                    <CheckCircle2 size={20} className="hero__featureIcon" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </motion.ul>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="hero__cta"
                        >
                            <Link
                                href={heroData.primaryCtaLink || '/services'}
                                className="hero__btn hero__btn--primary"
                            >
                                {heroData.primaryCtaText || 'Khám phá giải pháp'}
                                <ArrowRight size={20} />
                            </Link>
                            <Link
                                href={heroData.secondaryCtaLink || '/about'}
                                className="hero__btn hero__btn--secondary"
                            >
                                {heroData.secondaryCtaText || 'Tìm hiểu thêm'}
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="hero__scroll"
            >
                <span>Cuộn xuống</span>
                <div className="hero__mouse">
                    <div className="hero__wheel" />
                </div>
            </motion.div>
        </section>
    )
}
