import type { CareProtocol, ProtocolCheckLog } from '@/src/types/health';

export const UTF8_BOM = '\uFEFF';

/**
 * Build a UTF-8 BOM CSV string for a care protocol and recent check logs
 * so Vietnamese characters render cleanly in Excel and Google Sheets.
 */
export function buildProtocolSheetCsv(
  protocol: CareProtocol,
  dates: string[],
  checkLogs: ProtocolCheckLog[]
): string {
  const header = ['Phác đồ', 'Hạng mục', 'Liều lượng', 'Giờ uống', 'Lưu ý', ...dates];
  const rows = protocol.items.map((item) => {
    const dayCells = dates.map((date) => {
      const found = checkLogs.find(
        (log) =>
          log.protocolId === protocol.id &&
          log.itemId === item.id &&
          log.date === date &&
          log.completed
      );
      return found ? 'Đã uống' : 'Chưa';
    });
    return [
      protocol.title,
      item.name,
      item.dosage,
      item.timeOfDay,
      item.timingNote,
      ...dayCells,
    ];
  });

  const escapeCell = (cell: string) => `"${cell.replace(/"/g, '""')}"`;
  const csvBody = [header, ...rows]
    .map((row) => row.map(escapeCell).join(','))
    .join('\n');

  return `${UTF8_BOM}${csvBody}`;
}
