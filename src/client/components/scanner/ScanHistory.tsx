import React from 'react'
import type { ScanResult } from '../../services/ScannerService'
import { formatDate } from './ScanResults'

interface Props {
    history: ScanResult[]
    onOpen: (result: ScanResult) => void
    onClear: () => void
}

function scoreClass(score: number) {
    if (score >= 75) return 'priority-low'
    if (score >= 50) return 'priority-medium'
    return 'priority-critical'
}

export default function ScanHistory({ history, onOpen, onClear }: Props) {
    return (
        <section className="dashboard__table-container scan-history">
            <div className="scan-history__head">
                <h2 className="dashboard__section-title">Scan history</h2>
                {history.length > 0 && (
                    <button className="wizard__btn wizard__btn--ghost" onClick={onClear}>
                        Clear history
                    </button>
                )}
            </div>
            {history.length === 0 ? (
                <div className="empty-state">No scans yet. Run one from the Scanner tab.</div>
            ) : (
                <div className="dashboard__keywords-table">
                    <table className="keywords-table">
                        <thead>
                            <tr>
                                <th>URL</th>
                                <th>Keyword</th>
                                <th>SEO</th>
                                <th>AI Visibility</th>
                                <th>Date</th>
                                <th aria-label="Actions" />
                            </tr>
                        </thead>
                        <tbody>
                            {history.map((r) => (
                                <tr key={r.id}>
                                    <td className="keyword-text scan-history__url">{r.url}</td>
                                    <td>{r.keyword || '—'}</td>
                                    <td>
                                        <span className={`priority-badge ${scoreClass(r.seoScore)}`}>{r.seoScore}</span>
                                    </td>
                                    <td>
                                        <span className={`priority-badge ${scoreClass(r.aiVisibility)}`}>
                                            {r.aiVisibility}
                                        </span>
                                    </td>
                                    <td>{formatDate(r.scannedAt)}</td>
                                    <td>
                                        <button className="dashboard__scan-btn" onClick={() => onOpen(r)}>
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    )
}
