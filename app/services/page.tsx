import Services from '@/components/Services'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function ServicesPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pt-20">
                <Services />
            </main>
            <Footer />
        </div>
    )
}
