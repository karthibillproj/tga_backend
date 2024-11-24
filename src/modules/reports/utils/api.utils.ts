//import fetch from 'node-fetch';

import { reports } from './dataFile';

interface ApiResponse {
    data: any[];
}


// Sample data for each report type
// const reports = {
//     inventory: [
//         { productId: 'P001', location: 'Warehouse A', quantity: 150 },
//         { productId: 'P002', location: 'Warehouse B', quantity: 90 },
//     ],
//     sales: [
//         { orderId: 'O001', productId: 'P001', quantity: 30, date: '2023-01-15' },
//         { orderId: 'O002', productId: 'P002', quantity: 20, date: '2023-01-16' },
//     ],
//     vendorPerformance: [
//         { vendorId: 'V001', name: 'Vendor A', performanceScore: 85 },
//         { vendorId: 'V002', name: 'Vendor B', performanceScore: 78 },
//     ],
//     transactionHistory: [
//         { orderId: 'O003', productId: 'P003', transactionType: 'Return', quantity: 5, date: '2023-01-17' },
//         { orderId: 'O004', productId: 'P004', transactionType: 'Sale', quantity: 15, date: '2023-01-18' },
//     ],
//     default: [ ]
// };


export async function fetchDataFromApi(endpoint: string, reportType: string,startDate: string, endDate: string): Promise<ApiResponse> {
   console.log(startDate);
   console.log(endDate);
   console.log(endpoint);
   switch (reportType) {
    case 'inventory':
      return {data:reports.inventory};
    case 'sales':
      return {data:reports.sales};
    case 'vendorPerformance':
        return {data:reports.vendorPerformance};
    case 'transactionHistory':
        return {data:reports.vendorPerformance};
    default:
        return {data:reports.default};
  }
    return {data:reports.default};
}
