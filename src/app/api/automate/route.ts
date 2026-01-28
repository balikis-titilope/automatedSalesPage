import { NextRequest, NextResponse } from 'next/server';
import { getSalespersonById, updateSalespersonStatus } from '@/lib/airtable';
import { syncHubSpotContact } from '@/lib/hubspot';
import { provisionChatbot } from '@/lib/chatbase';

export async function POST(req: NextRequest) {
    const { recordId, secret } = await req.json();

    // Webhook validation (Rule 13)
    if (secret !== process.env.WEBHOOK_SECRET) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 1. Validate Airtable data (Rule 5 & 8)
    const salesperson = await getSalespersonById(recordId);

    if (!salesperson) {
        return NextResponse.json({ error: 'Record not found' }, { status: 404 });
    }

    // Mandatory Data Contract check
    if (!salesperson.name || !salesperson.email || !salesperson.tier || !salesperson.status) {
        console.error('Validation Failed: Missing required fields');
        return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Lifecycle gating (Rule 4)
    if (salesperson.status !== 'Ready') {
        return NextResponse.json({ error: 'Status must be Ready to trigger automation' }, { status: 400 });
    }

    try {
        console.log(`[Automation] Starting sync for ${salesperson.name} (${salesperson.email})`);

        // 2. Hubspot Sync (Idempotent - Rule 9)
        const hubspotId = await syncHubSpotContact(salesperson.email, salesperson.name);
        console.log(`[Automation] HubSpot Sync Complete: ${hubspotId}`);

        let chatbaseId = null;

        // 3. Tier-Based Routing (Rule 6)
        if (salesperson.tier === 'Elite') {
            console.log(`[Automation] Elite Tier detected. Provisioning Chatbase...`);
            chatbaseId = await provisionChatbot(salesperson.name);
            console.log(`[Automation] Chatbase Provisioned: ${chatbaseId}`);
        }

        // 4. Update Airtable to Live (Rule 4 & 11)
        console.log(`[Automation] Finalizing status update in Airtable...`);
        await updateSalespersonStatus(recordId, 'Live', {
            'HubSpot ID': hubspotId,
            'Chatbase ID': chatbaseId
        });

        console.log(`[Automation] Successfully completed for ${recordId}`);
        return NextResponse.json({ success: true, url: `/sales/${recordId}` });

    } catch (error) {
        console.error('[Automation] Critical Failure:', error);
        await updateSalespersonStatus(recordId, 'Error'); // Simple fail fast (Rule 12)
        return NextResponse.json({ error: 'Internal system failure during automation' }, { status: 500 });
    }
}
