'use client'

import { CaseStudy as CaseStudyType } from '@/types'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Award, TrendingUp, CheckCircle } from 'lucide-react'

interface CaseStudiesProps {
    data?: CaseStudyType[]
}

export default function CaseStudies({ data }: CaseStudiesProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    const defaultData: CaseStudyType[] = [
        {
            _id: '1',
            title: 'Hệ thống phần mềm toàn diện dành cho nhà xe',
            client: 'Nhà xe Phương Ly',
            description: 'Xây dựng hệ thống crm quản lý toàn diện, trải nghiệm đặt vé nhanh chóng trên zalo mini app',
            challenge: 'Tận dụng hệ sinh thái của zalo và tối ưu chi phí',
            solution: 'Zalo Mini App tích hợp CRM',
            results: ['Tăng 40% hiệu suất', 'Giảm 30% chi phí vận hành'],
            technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
            image: null,
            featured: true,
            order: 1,
        },
        {
            _id: '2',
            title: 'Hệ thống quản lý kho',
            client: 'LogiTrack',
            description: 'Phát triển hệ thống quản lý kho với theo dõi thời gian thực và tối ưu hóa quy trình vận hành',
            challenge: 'Dễ dàng quản lí, tích hợp đa kênh',
            solution: 'Ứng dụng trí tuệ nhân tạo và blockchain trong quản lý',
            results: ['500K+ người dùng', '4.8★ đánh giá'],
            technologies: ['React Native', 'AWS', 'Blockchain'],
            image: null,
            featured: true,
            order: 2,
        },
        {
            _id: '3',
            title: 'Nền tảng E-commerce B2B',
            client: 'TradeHub',
            description: 'Xây dựng sàn thương mại điện tử B2B với tính năng đấu thầu và quản lý đơn hàng',
            challenge: 'Xử lý giao dịch lớn',
            solution: 'Scalable cloud infrastructure',
            results: ['1M+ giao dịch/tháng', '99.9% uptime'],
            technologies: ['Next.js', 'GraphQL', 'MongoDB', 'Redis'],
            image: null,
            featured: true,
            order: 3,
        },
    ]

    const caseStudies = data || defaultData

    return (
        <section id="case-studies" ref={ref}>
            <div className="casestudies-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="casestudies-header"
                >
                    <span className="casestudies-badge">
                        <Award className="w-3 h-3" />
                        Dự án tiêu biểu
                    </span>
                    <h2 className="casestudies-title">
                        Những thành công{' '}
                        <span className="gradient-text-secondary">đáng tự hào</span>
                    </h2>
                    <p className="casestudies-description">
                        Khám phá các dự án thành công mà chúng tôi đã triển khai cho khách hàng
                    </p>
                </motion.div>

                <div className="casestudies-grid">
                    {caseStudies.map((caseStudy, index) => {
                        const gradients = ['gradient-1', 'gradient-2', 'gradient-3']

                        return (
                            <motion.div
                                key={caseStudy._id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <div className="casestudy-card">
                                    <div className={`casestudy-card-header ${gradients[index % 3]}`}>
                                        <TrendingUp className="w-16 h-16 casestudy-icon" />
                                        {caseStudy.featured && (
                                            <div className="casestudy-featured-badge">
                                                <Award className="w-3 h-3" />
                                                Featured
                                            </div>
                                        )}
                                    </div>

                                    <div className="casestudy-card-content">
                                        <p className="casestudy-client">{caseStudy.client}</p>
                                        <h3 className="casestudy-title">{caseStudy.title}</h3>
                                        <p className="casestudy-description">{caseStudy.description}</p>

                                        <div className="casestudy-technologies">
                                            {caseStudy.technologies?.map((tech, idx) => (
                                                <span key={idx} className="casestudy-tech-tag">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>

                                        <ul className="casestudy-results">
                                            {caseStudy.results?.map((result, idx) => (
                                                <li key={idx} className="casestudy-result">
                                                    <CheckCircle className="w-4 h-4 casestudy-result-icon" />
                                                    <span>{result}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="casestudy-card-footer">
                                        <a href="#contact" className="casestudy-view-link">
                                            Xem chi tiết
                                            <ExternalLink className="w-4 h-4" />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
