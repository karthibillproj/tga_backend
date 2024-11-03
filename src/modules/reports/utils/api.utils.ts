import fetch from 'node-fetch';

interface ApiResponse {
    data: any[];
}

interface Filters {
    [key: string]: string | number | boolean;
}

export async function fetchDataFromApi(endpoint: string, filters?: Filters): Promise<ApiResponse> {
    let url = endpoint;
    if (filters) {
        const queryParams = new URLSearchParams(filters as any).toString();
        url += `?${queryParams}`;
    }
    const response = await fetch(url);
    const data = await response.json();
    return data;
}
