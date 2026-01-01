'use client'

import { About as AboutType } from '@/types'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, Eye, Sparkles, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface AboutProps {
    data?: AboutType
}

export default function About({ data }: AboutProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    const defaultData: AboutType = {
        title: 'Về MiTech',
        description: [],
        mission: 'Đơn vị cung cấp giải pháp chuyển đổi số dành cho doanh nghiệp, chuyên phát triển Zalo Mini App và các giải pháp công nghệ tiên tiến',
        vision: 'Trở thành đối tác công nghệ hàng đầu trong lĩnh vực chuyển đổi số cho doanh nghiệp B2B tại Việt Nam',
        statistics: [
            { label: 'Dự án hoàn thành', value: '150', suffix: '+' },
            { label: 'Khách hàng hài lòng', value: '98', suffix: '%' },
            { label: 'Năm kinh nghiệm', value: '10', suffix: '+' },
            { label: 'Chuyên gia', value: '50', suffix: '+' },
        ],
    }

    const aboutData = data || defaultData

    return (
        <section id="about" ref={ref}>
            <div className="about-container">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="about-header"
                >
                    <span className="about-badge">
                        <Sparkles size={16} />
                        {aboutData.title}
                    </span>
                    <h2 className="about-title">
                        Đối tác{' '}
                        <span className="about-title-gradient">đáng tin cậy</span>
                        {' '}của bạn
                    </h2>
                </motion.div>

                {/* Main Content - 2 Column Layout */}
                <div className="about-main">
                    {/* Left Column - Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                        className="about-content"
                    >
                        {/* Quote/Slogan */}
                        <div className="about-quote">
                            <p className="about-quote-text">
                                "Công nghệ không chỉ là công cụ, mà là{' '}
                                <span className="about-quote-highlight">nền tảng cốt lõi</span>{' '}
                                để doanh nghiệp phát triển bền vững"
                            </p>
                            <p className="about-quote-description">
                                Chúng tôi tin rằng chuyển đổi số thành công bắt đầu từ việc hiểu rõ bản chất
                                kinh doanh và ứng dụng công nghệ phù hợp. MiTech đồng hành cùng doanh nghiệp
                                từ ý tưởng đến triển khai, tạo ra giá trị thực sự từ công nghệ.
                            </p>
                        </div>

                        {/* Mission Section */}
                        <div className="about-section">
                            <div className="about-section-header">
                                <div className="about-icon mission">
                                    <Target className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="about-section-title">Sứ mệnh</h3>
                            </div>
                            <p className="about-section-text">{aboutData.mission}</p>
                        </div>

                        {/* Vision Section */}
                        <div className="about-section">
                            <div className="about-section-header">
                                <div className="about-icon vision">
                                    <Eye className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="about-section-title">Tầm nhìn</h3>
                            </div>
                            <p className="about-section-text">{aboutData.vision}</p>
                        </div>
                    </motion.div>

                    {/* Right Column - Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                        className="about-image-wrapper"
                    >
                        <Image
                            src="/zalo-hero.png"
                            alt="MiTech Team"
                            fill
                            className="about-image"
                        />
                        <div className="about-image-overlay" />
                    </motion.div>
                </div>

                {/* Statistics Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="about-stats"
                >
                    {aboutData.statistics?.map((stat, index) => {
                        const colors = ['cyan', 'blue', 'purple', 'pink']
                        return (
                            <div key={index} className="about-stat-card">
                                <div className={`about-stat-value ${colors[index]}`}>
                                    {stat.value}{stat.suffix}
                                </div>
                                <div className="about-stat-label">{stat.label}</div>
                            </div>
                        )
                    })}
                </motion.div>

                {/* CTA Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="about-cta"
                >
                    <div className="about-cta-blur left" />
                    <div className="about-cta-blur right" />

                    <div className="about-cta-content">
                        <h3 className="about-cta-title">
                            Sẵn sàng bắt đầu dự án của bạn?
                        </h3>
                        <p className="about-cta-description">
                            Hãy để chúng tôi giúp bạn chuyển đổi số và phát triển doanh nghiệp với các giải pháp công nghệ tiên tiến
                        </p>
                        <Link href="/contact" className="about-cta-button">
                            Liên hệ ngay
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
