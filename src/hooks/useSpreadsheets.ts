import { useQuery } from "@tanstack/react-query";

async function getSpreadsheets() {
  // Mocked API call
  return new Promise<Array<{ id: string; name: string }>>((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 'scout-report-1', name: 'Scout Report 1' },
        { id: 'scout-report-2', name: 'Scout Report 2' },
        { id: 'shortlist-2025', name: 'Shortlist 2025' },
        { id: 'youth-prospects', name: 'Youth Prospects' },
      ]);
    }, 500);
  });
}

export function useSpreadsheets() {
  return useQuery({
    queryKey: ["spreadsheets"],
    queryFn: getSpreadsheets,
  });
}
