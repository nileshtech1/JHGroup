export const extractAccountAndYTD = data => {
  if (!data || !data.Reports || data.Reports.length === 0) {
    return [];
  }

  const report = data.Reports[0];
  if (!report.Rows) {
    return [];
  }

  const extractedData = [];

  report.Rows.forEach(row => {
    if (row.RowType === 'Section' && row.Rows) {
      row.Rows.forEach(dataRow => {
        if (
          dataRow.RowType === 'Row' &&
          dataRow.Cells &&
          dataRow.Cells.length > 0
        ) {
          const accountCell = dataRow.Cells[0];
          const ytdCreditCell = dataRow.Cells[4]; 

          if (accountCell && ytdCreditCell) {
            extractedData.push({
              account: accountCell.Value,
              ytdCredit: ytdCreditCell.Value,
            });
          }
        }
      });
    }
  });

  return extractedData;
};
