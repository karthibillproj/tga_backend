import { createObjectCsvWriter } from 'csv-writer';
import { ObjectMap } from 'csv-writer/src/lib/lang/object';
import * as path from 'path';

// Define the expected header item structure
interface ObjectHeaderItem {
    id: string;
    title: string;
}

export const generateCSV = async (data: ObjectMap<any>[], type: string) => {
  const headers = getHeaders(type);
  const csvWriter = createObjectCsvWriter({
    path: path.join(__dirname, `../../public/reports/${type}-report.csv`),
    header: headers,
  });

  await csvWriter.writeRecords(data);
  return `http://localhost:3002/reports/${type}-report.csv`;
};

function getHeaders(type: string): ObjectHeaderItem[] {
  switch (type) {
    case 'inventory':
      return [
        { id: 'productId', title: 'Product ID' },
        { id: 'location', title: 'Location' },
        { id: 'quantity', title: 'Quantity' },
      ];
    case 'sales':
      return [
        { id: 'orderId', title: 'Order ID' },
        { id: 'productId', title: 'Product ID' },
        { id: 'quantity', title: 'Quantity' },
        { id: 'date', title: 'Date' },
      ];
    case 'vendorPerformance':
      return [
        { id: 'vendorId', title: 'Vendor ID' },
        { id: 'name', title: 'Name' },
        { id: 'performanceScore', title: 'Performance Score' },
      ];
    case 'transactionHistory':
      return [
        { id: 'orderId', title: 'Order ID' },
        { id: 'productId', title: 'Product ID' },
        { id: 'transactionType', title: 'Transaction Type' },
        { id: 'quantity', title: 'Quantity' },
        { id: 'date', title: 'Date' },
      ];
      default:
          return [
              { id: 'error', title: `Report Type ${type} is not available !`}
          ]
  }
}
