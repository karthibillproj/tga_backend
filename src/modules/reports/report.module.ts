import { Module } from '@nestjs/common';
import { ReportController  } from '../reports/controller/report.controller';
import { ReportService } from './service/report.service';
import { fetchDataFromApi } from './utils/api.utils';
import { generateCSV } from './utils/generateCsv.utils';
import { generatePDF } from './utils/generatePdf.utils';

@Module({
    controllers: [ReportController],
    providers: [
        ReportService,
        { provide: 'FETCH_API', useValue: fetchDataFromApi },
        { provide: 'GENERATE_CSV', useValue: generateCSV },
        { provide: 'GENERATE_PDF', useValue: generatePDF }
    ],
})
export class ReportModule { }
