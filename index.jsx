import Main from './components/Main.jsx'
import AboutSection from './components/aboutSection.jsx'
import Footer from './components/footer.jsx'
import { createRoot } from 'react-dom/client'

const root = createRoot(document.getElementById('root'))

root.render(
    <div className="card">
        <Main />
        <AboutSection />
        <Footer />
    </div>
)