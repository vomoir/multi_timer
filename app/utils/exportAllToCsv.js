const exportAllToCSV = () => {
  const header = 'Attempt,Rider,Track,Time';
  const csvContent = [header, ...allAttempts].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'rider_attempts.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
