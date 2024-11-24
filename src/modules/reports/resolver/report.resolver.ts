// import { Resolver, Query, Args } from '@nestjs/graphql';
// import { ReportService } from '../service/report.service';

// const reportEndpoints = {
//     inventory: process.env.INVENTORY_REPORT_URL || 'http://localhost:3000/inventory',
//     sales: process.env.SALES_REPORT_URL || 'http://localhost:3002/graphql',
//     vendorPerformance: process.env.VENDOR_REPORT_URL || 'http://localhost:3000/vendor',
//     transactionHistory: process.env.TRANSACTION_HISTORY_REPORT_URL || 'http://localhost:3000/order'
// };

// @Resolver()
// export class ReportResolver {
//     constructor(private reportService: ReportService) { }

//     @Query(() => String)
//     async getInventoryReport(
//         @Args('reportType') reportType: string,
//         @Args('filters', { nullable: true }) filters: any
//     ): Promise<string> {
//         return this.reportService.fetchAndGenerateReport('inventory', reportEndpoints.inventory, reportType, filters);
//     }

//     @Query(() => String)
//     async getSalesTrendsReport(
//         @Args('reportType') reportType: string,
//         @Args('filters', { nullable: true }) filters: any
//     ): Promise<string> {
//         return this.reportService.fetchAndGenerateReport('sales', reportEndpoints.sales, reportType, filters);
//     }

//     @Query(() => String)
//     async getVendorPerformanceReport(
//         @Args('reportType') reportType: string,
//         @Args('filters', { nullable: true }) filters: any
//     ): Promise<string> {
//         return this.reportService.fetchAndGenerateReport('vendorPerformance', reportEndpoints.vendorPerformance, reportType, filters);
//     }

//     @Query(() => String)
//     async getOrderTransactionReport(
//         @Args('reportType') reportType: string,
//         @Args('filters', { nullable: true }) filters: any
//     ): Promise<string> {
//         return this.reportService.fetchAndGenerateReport('transactionHistory', reportEndpoints.transactionHistory, reportType, filters);        
//     }
// }
