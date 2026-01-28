import SalesPageContent from '@/components/SalesPageContent';

export default function PreviewPage() {
    const mockSalesperson = {
        name: 'Robin Lang',
        email: 'robin.lang@vintedge.com',
        tier: 'Elite',
        chatbaseId: 'mock_bot_id',
    };

    return <SalesPageContent salesperson={mockSalesperson} isPreview={true} />;
}
