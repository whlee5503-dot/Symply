// Browser copies of personal data are not separated per user.
// We remember which user owns them and remove them when the user changes.

const OWNER_KEY = 'symply-data-owner'
const LOGS_KEY = 'symply-logs'
const PROFILE_KEY = 'symply-profile'
const VISIT_KEY = 'symply-next-visit'
const ONBOARDING_KEY_PREFIX = 'symply-onboarded:'

export function clearPersonalData(): void {
    try {
        for (const key of [OWNER_KEY, LOGS_KEY, PROFILE_KEY, VISIT_KEY]) {
            localStorage.removeItem(key)
        }
    } catch {
        // Storage may be unavailable; there is nothing to clear in that case.
    }
}

// Data saved before the owner key existed. If there is no sign of another user,
// keep everything. Otherwise keep only logs written by this user. Profile and
// next visit carry no user id, so they are removed in that case.
function cleanUnownedData(uid: string): void {
    let hasForeignData = Object.keys(localStorage).some(
        key => key.startsWith(ONBOARDING_KEY_PREFIX) && key !== ONBOARDING_KEY_PREFIX + uid,
    )

    let entries: [string, { userId?: string } | null][] = []
    const raw = localStorage.getItem(LOGS_KEY)
    if (raw) {
        try {
            entries = Object.entries(JSON.parse(raw))
        } catch {
            // Unreadable data cannot be attributed to anyone.
            localStorage.removeItem(LOGS_KEY)
        }
    }
    if (entries.some(([, entry]) => entry?.userId && entry.userId !== uid)) {
        hasForeignData = true
    }
    if (!hasForeignData) return

    // Some entries (cycle tracker) have no userId; they cannot be attributed.
    if (entries.length > 0) {
        const own = entries.filter(([, entry]) => entry?.userId === uid)
        localStorage.setItem(LOGS_KEY, JSON.stringify(Object.fromEntries(own)))
    }
    localStorage.removeItem(PROFILE_KEY)
    localStorage.removeItem(VISIT_KEY)
}

// Call before any screen reads local data for the signed-in user.
export function claimLocalData(uid: string): void {
    try {
        const owner = localStorage.getItem(OWNER_KEY)
        if (owner === uid) return
        if (owner) clearPersonalData()
        else cleanUnownedData(uid)
        localStorage.setItem(OWNER_KEY, uid)
    } catch {
        // Storage may be unavailable; the app then has no local copies to leak.
    }
}

// After logout or on a new device, restore the settings copy that the home
// screen reads from the user's own server document.
export function restoreLocalProfile(data: Record<string, unknown>): void {
    try {
        if (localStorage.getItem(PROFILE_KEY)) return
        localStorage.setItem(PROFILE_KEY, JSON.stringify({
            name: data.displayName ?? '',
            gender: data.gender ?? '',
            conditions: data.conditions ?? [],
            primaryCondition: data.primaryCondition ?? undefined,
            medications: data.medications ?? [],
        }))
        window.dispatchEvent(new Event('symply-profile-updated'))
    } catch {
        // Storage may be unavailable; the settings screen still loads from the server.
    }
}