'use client'

import Link from 'next/link'
import { Facebook, Youtube, Twitter, Mail, Phone, ArrowRight, Sparkles } from 'lucide-react'

export default function Footer() {
    return (
        <footer>
            {/* Background decorations */}
            <div className="footer-bg-decoration">
                <div className="footer-bg-blur-1" />
                <div className="footer-bg-blur-2" />
            </div>

            <div className="footer-container">
                {/* Top area */}
                <div className="footer-grid">
                    {/* Brand */}
                    <div>
                        <div className="footer-brand">
                            {/* Logo */}
                            <div className="footer-logo">
                                <Sparkles className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <p className="footer-brand-name">
                                    Mi<span>Tech</span>
                                </p>
                                <p className="footer-brand-tagline">Technology Solutions for B2B</p>
                            </div>
                        </div>

                        <p className="footer-description">
                            Chúng tôi cung cấp giải pháp công nghệ cho doanh nghiệp: chuyển đổi số, phát triển phần mềm,
                            và tối ưu vận hành.
                        </p>

                        {/* Contact */}
                        <div className="footer-contact">
                            <a href="tel:0812202668" className="footer-contact-item">
                                <div className="footer-contact-icon phone">
                                    <Phone className="h-4 w-4 text-cyan-400" />
                                </div>
                                <span className="font-medium">0812.202.668</span>
                            </a>
                            <div className="footer-contact-divider" />
                            <a href="mailto:mitechsevice@gmail.com" className="footer-contact-item">
                                <div className="footer-contact-icon email">
                                    <Mail className="h-4 w-4 text-blue-400" />
                                </div>
                                <span className="font-medium">mitechsevice@gmail.com</span>
                            </a>
                        </div>

                        {/* Social */}
                        <div className="footer-social">
                            <p className="footer-social-title">Theo dõi chúng tôi</p>
                            <div className="footer-social-links">
                                <a href="https://www.facebook.com/profile.php?id=61583955702748" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="footer-social-link facebook">
                                    <Facebook className="h-5 w-5" />
                                </a>
                                <a href="#" aria-label="Youtube" className="footer-social-link youtube">
                                    <Youtube className="h-5 w-5" />
                                </a>
                                <a href="#" aria-label="Twitter" className="footer-social-link twitter">
                                    <Twitter className="h-5 w-5" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <p className="footer-nav-title">Điều hướng</p>
                        <ul className="footer-nav-list">
                            <li>
                                <Link href="/" className="footer-nav-link">
                                    <span className="footer-nav-dot" />
                                    Trang chủ
                                    <ArrowRight className="footer-nav-arrow" />
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="footer-nav-link">
                                    <span className="footer-nav-dot" />
                                    Giới thiệu
                                    <ArrowRight className="footer-nav-arrow" />
                                </Link>
                            </li>
                            <li>
                                <Link href="/services" className="footer-nav-link">
                                    <span className="footer-nav-dot" />
                                    Dịch vụ
                                    <ArrowRight className="footer-nav-arrow" />
                                </Link>
                            </li>
                            <li>
                                <Link href="/projects" className="footer-nav-link">
                                    <span className="footer-nav-dot" />
                                    Dự án
                                    <ArrowRight className="footer-nav-arrow" />
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="footer-nav-link">
                                    <span className="footer-nav-dot" />
                                    Liên hệ
                                    <ArrowRight className="footer-nav-arrow" />
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Lead form */}
                    <div className="footer-form-wrapper">
                        <div className="footer-form-glow" />

                        <div className="footer-form">
                            <div className="footer-form-header">
                                <div className="footer-form-line" />
                                <p className="footer-form-label">Để lại liên hệ</p>
                            </div>
                            <h3 className="footer-form-title">Nhận tư vấn giải pháp phù hợp</h3>
                            <p className="footer-form-description">
                                Nhập số điện thoại hoặc email, MiTech sẽ phản hồi sớm.
                            </p>

                            <form className="footer-form-inputs" onSubmit={(e) => e.preventDefault()}>
                                <input
                                    type="text"
                                    placeholder="Số điện thoại hoặc Email"
                                    className="footer-form-input"
                                />
                                <button type="submit" className="footer-form-button">
                                    Gửi yêu cầu
                                    <ArrowRight className="h-4 w-4" />
                                </button>
                            </form>

                            <p className="footer-form-note">
                                Bằng việc gửi, bạn đồng ý để MiTech liên hệ tư vấn.
                            </p>

                            {/* Decorative blurs */}
                            <div className="footer-form-blur-1" />
                            <div className="footer-form-blur-2" />
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="footer-bottom">
                    <div className="footer-bottom-divider" />
                    <div className="footer-bottom-content">
                        <p>© {new Date().getFullYear()} MiTech Technology., JSC. All rights reserved.</p>
                        <div className="footer-bottom-links">
                            <Link href="#" className="footer-bottom-link">Chính sách bảo mật</Link>
                            <span className="footer-bottom-separator">•</span>
                            <Link href="#" className="footer-bottom-link">Điều khoản sử dụng</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
