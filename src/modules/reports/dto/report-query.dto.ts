// src/dto/report-query.dto.ts

import { IsString, IsDateString } from 'class-validator';

export class ReportQueryDto {
  @IsString()
  reportType: string;
  @IsString()
  fileFormat: string;

  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;
}
