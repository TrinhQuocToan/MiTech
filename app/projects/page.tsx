import CaseStudies from '@/components/CaseStudies'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function ProjectsPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pt-20">
                <CaseStudies />
            </main>
            <Footer />
        </div>
    )
}
