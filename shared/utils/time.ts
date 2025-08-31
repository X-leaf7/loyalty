export function formatDateToYMD(isoString: string): string {
    const date = new Date(isoString)
  
    // Format as: May 24, 2025
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }
  