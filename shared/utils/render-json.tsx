export const renderJson = (jsonData: Record<string, any> | null): React.ReactNode => {
    if (!jsonData || typeof jsonData !== "object") return "-"

    return Object.entries(jsonData).map(([key, value], index) => {
        const displayValue =
            typeof value === "object" && value !== null
                ? JSON.stringify(value, null, 2)
                : value

        return (
            <div key={index} className="whitespace-pre-wrap">
                {`${key}: ${displayValue}`}
            </div>
        )
    })
}
