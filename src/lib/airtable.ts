import Airtable from 'airtable';

const getBase = () => {
    const apiKey = process.env.AIRTABLE_API_KEY;
    const baseId = process.env.AIRTABLE_BASE_ID;

    if (!apiKey || !baseId) {
        return null;
    }

    return new Airtable({ apiKey }).base(baseId);
};

export const getSalespersonById = async (recordId: string) => {
    const base = getBase();
    const tableName = process.env.AIRTABLE_TABLE_NAME;

    if (!base || !tableName) {
        console.warn('Airtable is not configured. Skipping lookup.');
        return null;
    }

    try {
        const record = await base(tableName).find(recordId);
        return {
            id: record.id,
            name: record.get('Salesperson Name') as string,
            email: record.get('Email') as string,
            tier: record.get('Tier') as string,
            status: record.get('Status') as string,
            chatbaseId: record.get('Chatbase ID') as string,
            hubspotId: record.get('HubSpot ID') as string,
        };
    } catch (error) {
        console.error('Error fetching from Airtable:', error);
        return null;
    }
};

export const updateSalespersonStatus = async (recordId: string, status: 'Live' | 'Error', extraData: any = {}) => {
    const base = getBase();
    const tableName = process.env.AIRTABLE_TABLE_NAME;

    if (!base || !tableName) {
        console.error('Airtable is not configured. Cannot update status.');
        return false;
    }

    try {
        await base(tableName).update(recordId, {
            'Status': status,
            ...extraData
        });
        return true;
    } catch (error) {
        console.error('Error updating Airtable:', error);
        return false;
    }
};

