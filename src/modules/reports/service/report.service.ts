import { Injectable } from '@nestjs/common';
import { fetchDataFromApi } from '../utils/api.utils';
import { generateCSV } from '../utils/generateCsv.utils';
import { generatePDF } from '../utils/generatePdf.utils';

const reportEndpoints = {
    inventory: process.env.INVENTORY_REPORT_URL || 'http://localhost:3000/inventory',
    sales: process.env.SALES_REPORT_URL || 'http://localhost:3002/graphql',
    vendorPerformance: process.env.VENDOR_REPORT_URL || 'http://localhost:3000/vendor',
    transactionHistory: process.env.TRANSACTION_HISTORY_REPORT_URL || 'http://localhost:3000/order'
};

@Injectable()
export class ReportService {
    constructor() {}

    async fetchAndGenerateReport(reportType: string, fileFormat : string, startDate: string, endDate: string):Promise<{ name: string; url: string }>  {
       
       
        const data = await fetchDataFromApi(reportEndpoints.inventory,reportType, startDate, endDate);
        if (!data) {
            throw new Error('No data available to generate the report.');
        }

        switch (fileFormat) {
            case 'csv':
                return generateCSV(data.data, reportType);
            case 'pdf':
                return generatePDF(data.data, reportType);
            default:
                throw new Error('Invalid report type specified.');
        }
    }
}
