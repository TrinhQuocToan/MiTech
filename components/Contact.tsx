'use client'

import { Contact as ContactType } from '@/types'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Phone, MapPin, Linkedin, Facebook, Twitter, Github, Send, MessageCircle } from 'lucide-react'

interface ContactProps {
    data?: ContactType
}

export default function Contact({ data }: ContactProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    const defaultData: ContactType = {
        email: 'mitechservive@gmail.com',
        phone: '0812.202.668',
        address: 'Việt Nam',
        socialLinks: {
            linkedin: 'https://linkedin.com',
            facebook: 'https://www.facebook.com/profile.php?id=61583955702748',
            twitter: 'https://twitter.com',
            github: 'https://github.com',
        },
        ctaTitle: 'Sẵn sàng chuyển đổi số cùng MiTech?',
        ctaDescription: 'Liên hệ với chúng tôi ngay hôm nay để được tư vấn miễn phí về giải pháp Zalo Mini App',
        ctaButtonText: 'Liên hệ ngay',
    }

    const contactData = data || defaultData

    const socialIcons: { [key: string]: any } = {
        linkedin: Linkedin,
        facebook: Facebook,
        twitter: Twitter,
        github: Github,
    }

    return (
        <section id="contact" ref={ref}>
            <div className="contact-container">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="contact-header"
                >
                    <span className="contact-badge">
                        <MessageCircle className="w-3 h-3" />
                        Liên hệ với chúng tôi
                    </span>
                    <h2 className="contact-title">
                        {contactData.ctaTitle || 'Liên hệ với chúng tôi'}
                    </h2>
                    <p className="contact-description">
                        {contactData.ctaDescription || 'Hãy để chúng tôi giúp bạn hiện thực hóa ý tưởng'}
                    </p>
                </motion.div>

                <div className="contact-grid">
                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="contact-info-section"
                    >
                        <h3 className="contact-info-title">Thông tin liên hệ</h3>

                        {/* Email */}
                        <div className="contact-info-card">
                            <div className="contact-info-card-header">
                                <div className="contact-icon-wrapper email">
                                    <Mail className="w-5 h-5 text-white" />
                                </div>
                                <div className="contact-info-content">
                                    <h4>Email</h4>
                                    <p>
                                        <a href={`mailto:${contactData.email}`}>{contactData.email}</a>
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="contact-info-card">
                            <div className="contact-info-card-header">
                                <div className="contact-icon-wrapper phone">
                                    <Phone className="w-5 h-5 text-white" />
                                </div>
                                <div className="contact-info-content">
                                    <h4>Điện thoại</h4>
                                    <p>
                                        <a href={`tel:${contactData.phone}`}>{contactData.phone}</a>
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Address */}
                        <div className="contact-info-card">
                            <div className="contact-info-card-header">
                                <div className="contact-icon-wrapper address">
                                    <MapPin className="w-5 h-5 text-white" />
                                </div>
                                <div className="contact-info-content">
                                    <h4>Địa chỉ</h4>
                                    <p>{contactData.address}</p>
                                </div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="contact-social">
                            <h4 className="contact-social-title">Kết nối với chúng tôi</h4>
                            <div className="contact-social-links">
                                {Object.entries(contactData.socialLinks || {}).map(([platform, url]) => {
                                    const Icon = socialIcons[platform]
                                    if (!Icon) return null
                                    return (
                                        <a
                                            key={platform}
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="contact-social-link"
                                            aria-label={platform}
                                        >
                                            <Icon className="w-5 h-5" />
                                        </a>
                                    )
                                })}
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <div className="contact-form-wrapper">
                            <h3 className="contact-form-title">Gửi tin nhắn cho chúng tôi</h3>
                            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                                <div className="contact-form-group">
                                    <label className="contact-form-label">Tên của bạn</label>
                                    <input
                                        type="text"
                                        placeholder="Nguyễn Văn A"
                                        className="contact-form-input"
                                    />
                                </div>

                                <div className="contact-form-group">
                                    <label className="contact-form-label">Email</label>
                                    <input
                                        type="email"
                                        placeholder="example@email.com"
                                        className="contact-form-input"
                                    />
                                </div>

                                <div className="contact-form-group">
                                    <label className="contact-form-label">Số điện thoại</label>
                                    <input
                                        type="tel"
                                        placeholder="0123456789"
                                        className="contact-form-input"
                                    />
                                </div>

                                <div className="contact-form-group">
                                    <label className="contact-form-label">Tin nhắn</label>
                                    <textarea
                                        placeholder="Nội dung tin nhắn..."
                                        className="contact-form-textarea"
                                    />
                                </div>

                                <button type="submit" className="contact-form-button">
                                    Gửi tin nhắn
                                    <Send className="w-4 h-4" />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
