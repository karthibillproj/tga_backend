import { createObjectCsvWriter } from 'csv-writer';
import { ObjectMap } from 'csv-writer/src/lib/lang/object';
import * as path from 'path';
import * as fs from 'fs';

// Define the expected header item structure
interface ObjectHeaderItem {
    id: string;
    title: string;
}

export const generateCSV = async (data: ObjectMap<any>[], type: string) => {
  const headers = getHeaders(type);
  const directoryPath = path.resolve(process.cwd(), 'public', 'reports');
    if (!fs.existsSync(directoryPath)) {
      fs.mkdirSync(directoryPath, { recursive: true });
    }
    
  const csvWriter = createObjectCsvWriter({
    path: path.join(directoryPath, `${type}-report.csv`),
    header: headers,
  });

  await csvWriter.writeRecords(data);
 // var reports={ name: type, url: `http://localhost:3002/reports/${type}-report.csv` };
  return { name: type, url: `http://localhost:3002/reports/${type}-report.csv` };
};

function getHeaders(type: string): ObjectHeaderItem[] {
  switch (type) {
    case 'inventory':
      return [
        { id: 'productId', title: 'Product ID' },
        { id: 'location', title: 'Location' },
        { id: 'quantity', title: 'Quantity' },
        { id: 'startDate', title: 'Start Date' },
        { id: 'startDate', title: 'End Date' },
      ];
    case 'sales':
      return [
        { id: 'orderId', title: 'Order ID' },
        { id: 'productId', title: 'Product ID' },
        { id: 'quantity', title: 'Quantity' },
        { id: 'date', title: 'Date' },
        { id: 'startDate', title: 'Start Date' },
        { id: 'startDate', title: 'End Date' },
      ];
    case 'vendorPerformance':
      return [
        { id: 'vendorId', title: 'Vendor ID' },
        { id: 'name', title: 'Name' },
        { id: 'performanceScore', title: 'Performance Score' },
        { id: 'startDate', title: 'Start Date' },
        { id: 'startDate', title: 'End Date' },
      ];
    case 'transactionHistory':
      return [
        { id: 'orderId', title: 'Order ID' },
        { id: 'productId', title: 'Product ID' },
        { id: 'transactionType', title: 'Transaction Type' },
        { id: 'quantity', title: 'Quantity' },
        { id: 'date', title: 'Date' },
        { id: 'startDate', title: 'Start Date' },
        { id: 'startDate', title: 'End Date' },
      ];
      default:
          return [
              { id: 'error', title: `Report Type ${type} is not available !`}
          ]
  }
}
