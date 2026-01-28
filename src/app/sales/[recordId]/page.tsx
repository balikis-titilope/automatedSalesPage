import { getSalespersonById } from '@/lib/airtable';
import { notFound } from 'next/navigation';
import SalesPageContent from '@/components/SalesPageContent';

export default async function SalesPage({ params }: { params: { recordId: string } }) {
    const salesperson = await getSalespersonById(params.recordId);

    if (!salesperson || (salesperson.status !== 'Live' && salesperson.status !== 'Ready')) {
        notFound();
    }

    return <SalesPageContent salesperson={salesperson} />;
}

