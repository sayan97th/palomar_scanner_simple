import React, { useMemo, useState } from 'react'
import { ScannerService, type ScanResult } from './services/ScannerService'
import ScanForm from './components/scanner/ScanForm'
import ScanResults from './components/scanner/ScanResults'
import ScanHistory from './components/scanner/ScanHistory'
import { RIBBON_SRC, SKYLINE_SRC, FOOTER_LOGO_SRC } from './components/scanner/brandAssets'
import './palomar-theme.css'
import './app.css'

const TABS = [
    { id: 'scanner', label: 'Scanner' },
    { id: 'history', label: 'History' },
]

function PalomarScannerSimpleLogo({ height = 44 }: { height?: number }) {
    return (
        <div
            style={{
                fontFamily: 'var(--snx-font-display)',
                fontSize: height * 0.8,
                fontWeight: 300,
                letterSpacing: '0.12em',
                lineHeight: `${height}px`,
                textTransform: 'uppercase',
                color: 'var(--snx-color-accent)',
            }}
        >
            Palomar Scanner Simple
        </div>
    )
}

export default function App() {
    const service = useMemo(() => new ScannerService(), [])
    const [activeTab, setActiveTab] = useState('scanner')
    const [scanning, setScanning] = useState(false)
    const [result, setResult] = useState<ScanResult | null>(null)
    const [history, setHistory] = useState<ScanResult[]>(() => service.getHistory())
    const [error, setError] = useState<string | null>(null)

    const handleScan = async (url: string, keyword: string) => {
        setScanning(true)
        setError(null)
        try {
            const r = await service.scan(url, keyword)
            setResult(r)
            setHistory(service.getHistory())
        } catch (err) {
            setError(`The scan could not be completed: ${(err as Error)?.message || 'unknown error'}`)
        } finally {
            setScanning(false)
        }
    }

    const handleOpen = (r: ScanResult) => {
        setResult(r)
        setActiveTab('scanner')
    }

    const handleClear = () => {
        service.clearHistory()
        setHistory([])
    }

    return (
        <div className="dashboard">
            <header className="dashboard__header">
                <div className="dashboard__header-ribbon-wrap" aria-hidden="true">
                    <img className="dashboard__header-ribbon" src={RIBBON_SRC} alt="" />
                </div>
                <div className="dashboard__header-text">
                    <PalomarScannerSimpleLogo />
                    <p className="dashboard__subtitle" style={{ marginTop: '1rem' }}>
                        Scan any page for SEO and AI visibility — a 97th Floor product
                    </p>
                </div>
            </header>

            <section className="dashboard__scan-warning" role="status">
                <strong>Test mode.</strong> Results are simulated in the browser; no page is actually fetched.
            </section>

            {error && (
                <section className="dashboard__load-error" role="alert">
                    {error}
                </section>
            )}

            <nav className="dashboard__tabs" role="tablist">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        role="tab"
                        aria-selected={activeTab === tab.id}
                        className={`dashboard__tab ${activeTab === tab.id ? 'is-active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                        {tab.id === 'history' && history.length > 0 && (
                            <span className="scan-tab__count">{history.length}</span>
                        )}
                    </button>
                ))}
            </nav>

            <main className="dashboard__content">
                {activeTab === 'scanner' && (
                    <>
                        <ScanForm scanning={scanning} onScan={handleScan} />
                        {scanning && <div className="empty-state">Scanning page…</div>}
                        {!scanning && result && <ScanResults result={result} />}
                        {!scanning && !result && (
                            <section className="onboarding-banner">
                                <div className="onboarding-banner__icon">🔭</div>
                                <div className="onboarding-banner__body">
                                    <h2 className="onboarding-banner__title">Welcome to Palomar Scanner Simple</h2>
                                    <p className="onboarding-banner__text">
                                        Enter a page URL and, optionally, the keyword it should rank for. The scan
                                        returns three scores and a list of on-page checks.
                                    </p>
                                </div>
                            </section>
                        )}
                    </>
                )}

                {activeTab === 'history' && (
                    <ScanHistory history={history} onOpen={handleOpen} onClear={handleClear} />
                )}
            </main>

            <footer className="dashboard__footer">
                <div
                    className="dashboard__footer-sky"
                    style={{
                        backgroundImage: `linear-gradient(to bottom, rgba(250,250,245,1) 0%, rgba(250,250,245,0.55) 18%, rgba(250,250,245,0) 55%), url(${SKYLINE_SRC})`,
                    }}
                >
                    <div className="dashboard__footer-brand">
                        <img className="dashboard__footer-logo" src={FOOTER_LOGO_SRC} alt="97th Floor" />
                        <span className="dashboard__footer-brand-tag">Elevating People and Brands We Believe In</span>
                    </div>
                    <div className="dashboard__footer-stripe">
                        <span className="dashboard__footer-product">Palomar Scanner Simple</span>
                        <span className="dashboard__footer-sep">·</span>
                        <span>
                            For help, contact <a href="mailto:reporting@97thfloor.com">reporting@97thfloor.com</a>
                        </span>
                        <span className="dashboard__footer-sep">·</span>
                        <span>© 2026 97th Floor. All rights reserved.</span>
                    </div>
                </div>
            </footer>
        </div>
    )
}
