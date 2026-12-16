/**
 * ScannerService — TEST MODE.
 *
 * Simulates a page scan so the UI can be built and tried without a backend.
 * Results are deterministic per URL (same URL -> same scores), so the demo is
 * repeatable. Replace `scan()` with a real call (e.g. a Scripted REST API on the
 * instance via fetch + window.g_ck) once the scanner backend exists.
 */

export type CheckStatus = 'pass' | 'warn' | 'fail'

export interface ScanCheck {
    id: string
    label: string
    status: CheckStatus
    detail: string
}

export interface ScanResult {
    id: string
    url: string
    keyword: string
    scannedAt: string
    seoScore: number
    aiVisibility: number
    technicalHealth: number
    checks: ScanCheck[]
}

const HISTORY_KEY = 'palomar-scanner:history'
const HISTORY_LIMIT = 20

// Small deterministic hash -> pseudo-random generator seeded by the URL.
function seededRandom(seed: string) {
    let h = 2166136261
    for (let i = 0; i < seed.length; i++) {
        h ^= seed.charCodeAt(i)
        h = Math.imul(h, 16777619)
    }
    return () => {
        h = Math.imul(h ^ (h >>> 15), 2246822507)
        h = Math.imul(h ^ (h >>> 13), 3266489909)
        h ^= h >>> 16
        return (h >>> 0) / 4294967296
    }
}

const CHECK_DEFS: Array<{ id: string; label: string; details: Record<CheckStatus, string> }> = [
    {
        id: 'https',
        label: 'HTTPS',
        details: {
            pass: 'The page is served over HTTPS.',
            warn: 'HTTPS works, but some resources load over HTTP.',
            fail: 'The page is not served over HTTPS.',
        },
    },
    {
        id: 'title',
        label: 'Title tag',
        details: {
            pass: 'Title is present and 50–60 characters long.',
            warn: 'Title is present but longer than 60 characters.',
            fail: 'No <title> tag found.',
        },
    },
    {
        id: 'meta',
        label: 'Meta description',
        details: {
            pass: 'Meta description is present and well sized.',
            warn: 'Meta description is shorter than 70 characters.',
            fail: 'No meta description found.',
        },
    },
    {
        id: 'h1',
        label: 'Single H1',
        details: {
            pass: 'Exactly one H1 on the page.',
            warn: 'More than one H1 on the page.',
            fail: 'No H1 on the page.',
        },
    },
    {
        id: 'keyword',
        label: 'Keyword in content',
        details: {
            pass: 'The target keyword appears in the title and first paragraph.',
            warn: 'The target keyword appears in the body only.',
            fail: 'The target keyword was not found on the page.',
        },
    },
    {
        id: 'schema',
        label: 'Structured data',
        details: {
            pass: 'Valid schema.org markup detected.',
            warn: 'Schema markup found, with warnings.',
            fail: 'No structured data detected.',
        },
    },
    {
        id: 'speed',
        label: 'Load time',
        details: {
            pass: 'Largest Contentful Paint under 2.5 s.',
            warn: 'Largest Contentful Paint between 2.5 s and 4 s.',
            fail: 'Largest Contentful Paint over 4 s.',
        },
    },
]

export function normalizeUrl(raw: string): string {
    const trimmed = raw.trim()
    if (!trimmed) return ''
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
}

export function isValidUrl(raw: string): boolean {
    try {
        const u = new URL(normalizeUrl(raw))
        return !!u.hostname && u.hostname.includes('.')
    } catch {
        return false
    }
}

export class ScannerService {
    async scan(rawUrl: string, keyword: string): Promise<ScanResult> {
        const url = normalizeUrl(rawUrl)
        // Simulated network latency.
        await new Promise((r) => setTimeout(r, 1200))

        const rand = seededRandom(`${url}|${keyword.trim().toLowerCase()}`)
        const checks: ScanCheck[] = CHECK_DEFS.map((def) => {
            const r = rand()
            let status: CheckStatus = r < 0.55 ? 'pass' : r < 0.82 ? 'warn' : 'fail'
            if (def.id === 'https' && url.startsWith('http://')) status = 'fail'
            if (def.id === 'keyword' && !keyword.trim()) status = 'warn'
            return { id: def.id, label: def.label, status, detail: def.details[status] }
        })

        const points = { pass: 1, warn: 0.5, fail: 0 }
        const checkScore = checks.reduce((s, c) => s + points[c.status], 0) / checks.length

        const result: ScanResult = {
            id: `${Date.now()}-${Math.floor(rand() * 1e6)}`,
            url,
            keyword: keyword.trim(),
            scannedAt: new Date().toISOString(),
            seoScore: Math.round(40 + checkScore * 55 + rand() * 5),
            aiVisibility: Math.round(15 + rand() * 70),
            technicalHealth: Math.round(50 + rand() * 50),
            checks,
        }
        this.saveToHistory(result)
        return result
    }

    getHistory(): ScanResult[] {
        try {
            return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]')
        } catch {
            return []
        }
    }

    clearHistory() {
        localStorage.removeItem(HISTORY_KEY)
    }

    private saveToHistory(result: ScanResult) {
        const history = [result, ...this.getHistory()].slice(0, HISTORY_LIMIT)
        try {
            localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
        } catch {
            // Storage full or blocked: history is a convenience, not required.
        }
    }
}
