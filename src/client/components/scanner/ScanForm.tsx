import React, { useState } from 'react'
import { isValidUrl } from '../../services/ScannerService'

interface Props {
    scanning: boolean
    onScan: (url: string, keyword: string) => void
}

export default function ScanForm({ scanning, onScan }: Props) {
    const [url, setUrl] = useState('')
    const [keyword, setKeyword] = useState('')
    const [touched, setTouched] = useState(false)

    const urlError = touched && !isValidUrl(url) ? 'Enter a valid URL, e.g. example.com/page' : ''

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setTouched(true)
        if (!isValidUrl(url) || scanning) return
        onScan(url, keyword)
    }

    return (
        <form className="dashboard__table-container scan-form" onSubmit={handleSubmit} noValidate>
            <h2 className="dashboard__section-title">Scan a page</h2>
            <div className="scan-form__row">
                <div className="wizard__field scan-form__field--url">
                    <label className="wizard__label" htmlFor="scan-url">
                        Page URL <span className="wizard__required">*</span>
                    </label>
                    <input
                        id="scan-url"
                        className="wizard__input"
                        type="text"
                        inputMode="url"
                        placeholder="https://example.com/page"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        onBlur={() => setTouched(true)}
                        aria-invalid={!!urlError}
                        aria-describedby={urlError ? 'scan-url-error' : undefined}
                        disabled={scanning}
                    />
                    {urlError && (
                        <span id="scan-url-error" className="scan-form__error">
                            {urlError}
                        </span>
                    )}
                </div>
                <div className="wizard__field scan-form__field--kw">
                    <label className="wizard__label" htmlFor="scan-keyword">
                        Target keyword
                    </label>
                    <input
                        id="scan-keyword"
                        className="wizard__input"
                        type="text"
                        placeholder="optional"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        disabled={scanning}
                    />
                </div>
                <button type="submit" className="wizard__btn wizard__btn--primary scan-form__submit" disabled={scanning}>
                    {scanning ? 'Scanning…' : 'Run scan'}
                </button>
            </div>
        </form>
    )
}
