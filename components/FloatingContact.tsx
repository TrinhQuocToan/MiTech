'use client'

import React from 'react'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

export default function FloatingContact() {
    return (
        <div className="fixed bottom-10 right-6 z-50 flex flex-col gap-4">
            <TooltipProvider>
                {/* Phone Button */}
                <Tooltip>
                    <TooltipTrigger asChild>
                        <motion.a
                            href="tel:0812202668"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            whileHover={{ scale: 1.1 }}
                            className="bg-lime-500 hover:bg-lime-600 text-white p-3 rounded-full shadow-lg flex items-center justify-center transition-colors w-14 h-14"
                        >
                            <Phone className="w-7 h-7 fill-current" />
                        </motion.a>
                    </TooltipTrigger>
                    <TooltipContent side="left">
                        <p>Gọi ngay: 0812.202.668</p>
                    </TooltipContent>
                </Tooltip>

                {/* Messenger Button */}
                <Tooltip>
                    <TooltipTrigger asChild>
                        <motion.a
                            href="https://m.me/mitech"
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.1 }}
                            whileHover={{ scale: 1.1 }}
                            className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg flex items-center justify-center transition-colors w-14 h-14"
                        >
                            {/* Messenger Icon SVG */}
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
                                <path d="M12 0C5.373 0 0 4.974 0 11.111C0 14.61 2.25 17.653 5.719 19.49V24L9.08 21.65C10.021 21.91 11.002 22.046 12 22.046C18.627 22.046 24 17.072 24 10.935C24 4.806 18.627 0 12 0ZM13.567 15.656L10.914 12.834L5.733 15.656L11.433 9.605L14.078 12.435L19.267 9.605L13.567 15.656Z" />
                            </svg>
                        </motion.a>
                    </TooltipTrigger>
                    <TooltipContent side="left">
                        <p>Chat Facebook</p>
                    </TooltipContent>
                </Tooltip>

                {/* Zalo Button */}
                <Tooltip>
                    <TooltipTrigger asChild>
                        <motion.a
                            href="https://zalo.me/0812202668"
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2 }}
                            whileHover={{ scale: 1.1 }}
                            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg flex items-center justify-center transition-colors w-14 h-14"
                        >
                            {/* Zalo Text SVG (Approximation for simplicity or simple text) */}
                            <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
                                <path d="M0 0H48V48H0V0Z" fill="none" />
                                <path d="M7 11C7 8.79086 8.79086 7 11 7H37C39.2091 7 41 8.79086 41 11V37C41 39.2091 39.2091 41 37 41H11C8.79086 41 7 39.2091 7 37V11Z" fill="none" />
                                <text x="50%" y="55%" textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="16" fontWeight="900" style={{ fontFamily: 'sans-serif' }}>Zalo</text>
                            </svg>
                        </motion.a>
                    </TooltipTrigger>
                    <TooltipContent side="left">
                        <p>Chat Zalo</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        </div>
    )
}
