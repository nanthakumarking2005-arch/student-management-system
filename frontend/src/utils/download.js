export function downloadReport(type, format) {
  const token = localStorage.getItem('token');
  const url = `/api/exports/${type}/${format}`;
  fetch(url, { headers: { Authorization: `Bearer ${token}` } })
    .then((response) => response.blob())
    .then((blob) => {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${type}-report.${format === 'excel' ? 'xlsx' : 'pdf'}`;
      link.click();
      URL.revokeObjectURL(link.href);
    });
}
