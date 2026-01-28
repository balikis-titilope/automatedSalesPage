export function trackTap(salespersonName: string, actionType: string) {
    // In a real production app, this would send data to a backend or tracking service.
    // For now, we log to console to demonstrate the "Tap Analytics" requirement.
    console.log(`[Tap Analytics] ${salespersonName} - Clicked: ${actionType} at ${new Date().toISOString()}`);

    // Future expansion: 
    // fetch('/api/analytics', { method: 'POST', body: JSON.stringify({ salespersonName, actionType, timestamp: Date.now() }) });
}
