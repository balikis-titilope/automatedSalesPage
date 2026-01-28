export function generateVCF(name: string, email: string, phone: string = '', title: string = ''): string {
    const vcard = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${name}`,
        `EMAIL;TYPE=INTERNET,WORK:${email}`,
        phone ? `TEL;TYPE=CELL:${phone}` : '',
        title ? `TITLE:${title}` : '',
        'ORG:Vintedge Digital',
        'END:VCARD'
    ].filter(Boolean).join('\n');

    return `data:text/vcard;charset=utf-8,${encodeURIComponent(vcard)}`;
}
