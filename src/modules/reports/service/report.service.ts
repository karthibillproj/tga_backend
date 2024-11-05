import { Injectable } from '@nestjs/common';
import { fetchDataFromApi } from '../utils/api.utils';
import { generateCSV } from '../utils/generateCsv.utils';
import { generatePDF } from '../utils/generatePdf.utils';

@Injectable()
export class ReportService {
    constructor() {}

    async fetchAndGenerateReport(report: string, endpoint: string, reportType: string, filters: any): Promise<string> {
        const data = await fetchDataFromApi(endpoint, filters);
        if (!data) {
            throw new Error('No data available to generate the report.');
        }

        switch (reportType) {
            case 'csv':
                return generateCSV(data.data, report);
            case 'pdf':
                return generatePDF(data.data, report);
            default:
                throw new Error('Invalid report type specified.');
        }
    }
}
