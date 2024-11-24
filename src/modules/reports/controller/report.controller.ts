// src/report/report.controller.ts

import { Controller, Get, Query } from '@nestjs/common';
import { ReportService } from '../service/report.service'
import { ReportQueryDto } from '../dto/report-query.dto';

@Controller('reports')
export class ReportController {
 constructor(private readonly reportService: ReportService) {}

  @Get()
  getReport(@Query() query: ReportQueryDto): Promise<{ name: string; url: string }> {
    const { reportType,fileFormat, startDate, endDate } = query;
    return this.reportService.fetchAndGenerateReport(reportType,fileFormat,startDate,endDate);
  }
}
