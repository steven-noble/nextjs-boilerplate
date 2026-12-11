import type { UserProfileTypes } from '@lib/types'

export const getDisplayName = (profile: UserProfileTypes): string => {
    const name = [profile.first_name, profile.last_name]
        .filter(Boolean)
        .join(' ')
    return name || 'User'
}
