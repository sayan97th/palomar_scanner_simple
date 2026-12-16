import React from 'react'
import ScoreDisplay from './ScoreDisplay'
import type { ScanResult } from '../../services/ScannerService'

const STATUS_LABEL = { pass: 'Pass', warn: 'Warning', fail: 'Fail' }

export function formatDate(iso: string) {
    return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}

export default function ScanResults({ result }: { result: ScanResult }) {
    const counts = result.checks.reduce(
        (acc, c) => ({ ...acc, [c.status]: acc[c.status] + 1 }),
        { pass: 0, warn: 0, fail: 0 }
    )

    return (
        <>
            <section className="dashboard__tracking">
                <span className="dashboard__tracking-label">Last scan</span>
                <span className="dashboard__tracking-brand">{result.keyword || 'No keyword'}</span>
                <span className="dashboard__tracking-domain">{result.url}</span>
                <span className="dashboard__tracking-domain">{formatDate(result.scannedAt)}</span>
            </section>

            <section className="dashboard__scores">
                <ScoreDisplay score={result.seoScore} label="SEO Score" />
                <ScoreDisplay score={result.aiVisibility} label="AI Visibility" />
                <ScoreDisplay score={result.technicalHealth} label="Technical Health" />
            </section>

            <section className="dashboard__table-container scan-checks">
                <h2 className="dashboard__section-title">
                    Checks
                    <span className="scan-checks__summary">
                        {counts.pass} passed · {counts.warn} warnings · {counts.fail} failed
                    </span>
                </h2>
                <div className="tasks-list">
                    {result.checks.map((check) => (
                        <div key={check.id} className="task-item">
                            <div className="task-header">
                                <span className="keyword-text">{check.label}</span>
                                <span className={`impact-badge scan-status--${check.status}`}>
                                    {STATUS_LABEL[check.status]}
                                </span>
                            </div>
                            <div className="task-recommendation">{check.detail}</div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}
