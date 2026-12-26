// Vendor-prefixed visibility properties from older browsers, not in lib.dom.d.ts
type LegacyDocument = Document & {
    msHidden?: boolean
    webkitHidden?: boolean
}

type HiddenProp = 'hidden' | 'msHidden' | 'webkitHidden'

const legacyDocument = () => document as LegacyDocument

export const getBrowserVisibilityProp = () => {
    const doc = legacyDocument()
    if (typeof doc.hidden !== 'undefined') {
        // Opera 12.10 and Firefox 18 and later support
        return 'visibilitychange'
    } else if (typeof doc.msHidden !== 'undefined') {
        return 'msvisibilitychange'
    } else if (typeof doc.webkitHidden !== 'undefined') {
        return 'webkitvisibilitychange'
    }
}

export const getBrowserDocumentHiddenProp = (): HiddenProp | undefined => {
    const doc = legacyDocument()
    if (typeof doc.hidden !== 'undefined') {
        return 'hidden'
    } else if (typeof doc.msHidden !== 'undefined') {
        return 'msHidden'
    } else if (typeof doc.webkitHidden !== 'undefined') {
        return 'webkitHidden'
    }
}

export const getIsDocumentHidden = () => {
    const prop = getBrowserDocumentHiddenProp()
    return prop ? !legacyDocument()[prop] : true
}
