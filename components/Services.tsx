'use client'

import { Service as ServiceType } from '@/types'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code, Database, Cloud, Smartphone, Lock, Zap, CheckCircle, ArrowRight } from 'lucide-react'

interface ServicesProps {
    data?: ServiceType[]
}

const iconMap: { [key: string]: any } = {
    Code,
    Database,
    Cloud,
    Smartphone,
    Lock,
    Zap,
}

export default function Services({ data }: ServicesProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    const defaultData: ServiceType[] = [
        {
            _id: '1',
            title: 'Zalo Mini App',
            description: 'Phát triển ứng dụng Zalo Mini App chuyên nghiệp, tối ưu trải nghiệm người dùng và tích hợp đầy đủ tính năng',
            icon: 'Smartphone',
            features: ['UI/UX Design', 'API Integration', 'Payment Gateway'],
            order: 1,
        },
        {
            _id: '2',
            title: 'Chuyển đổi số',
            description: 'Tư vấn và triển khai giải pháp chuyển đổi số toàn diện cho doanh nghiệp',
            icon: 'Zap',
            features: ['Digital Strategy', 'Process Automation', 'Cloud Migration'],
            order: 2,
        },
        {
            _id: '3',
            title: 'Phát triển phần mềm',
            description: 'Xây dựng ứng dụng web và mobile theo yêu cầu, tối ưu hiệu suất và bảo mật',
            icon: 'Code',
            features: ['Web Application', 'Mobile App', 'API Development'],
            order: 3,
        },
        {
            _id: '4',
            title: 'Giải pháp Cloud',
            description: 'Triển khai và quản lý hạ tầng đám mây, đảm bảo khả năng mở rộng',
            icon: 'Cloud',
            features: ['AWS/Azure/GCP', 'DevOps', 'Infrastructure'],
            order: 4,
        },
    ]

    const services = data || defaultData

    return (
        <section id="services" ref={ref}>
            <div className="services-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="services-header"
                >
                    <span className="services-badge">
                        <Zap className="w-3 h-3" />
                        Dịch vụ của chúng tôi
                    </span>
                    <h2 className="services-title">
                        Giải pháp công nghệ{' '}
                        <span className="gradient-text">toàn diện</span>
                    </h2>
                    <p className="services-description">
                        Chúng tôi cung cấp các dịch vụ công nghệ chuyên sâu, giúp doanh nghiệp của bạn
                        phát triển mạnh mẽ trong kỷ nguyên số
                    </p>
                </motion.div>

                <div className="services-grid">
                    {services.map((service, index) => {
                        const Icon = service.icon ? iconMap[service.icon] || Code : Code
                        const colors = ['cyan', 'blue', 'purple', 'pink']

                        return (
                            <motion.div
                                key={service._id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <div className="service-card">
                                    <div className="service-card-header">
                                        <div className={`service-icon-wrapper ${colors[index % 4]}`}>
                                            <Icon className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="service-card-title">{service.title}</h3>
                                        <p className="service-card-description">{service.description}</p>
                                    </div>

                                    <div className="service-card-content">
                                        <ul className="service-features">
                                            {service.features?.map((feature, idx) => (
                                                <li key={idx} className="service-feature">
                                                    <CheckCircle className="w-4 h-4 service-feature-icon" />
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="service-card-footer">
                                        <a href="#contact" className="service-learn-more">
                                            Tìm hiểu thêm
                                            <ArrowRight className="w-4 h-4" />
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
