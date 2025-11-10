const getStats = () => {
  const times = results.map((line) => {
    const timeStr = line.split(',').pop().trim(); // "00:14.704"
    const [min, sec] = timeStr.split(':').map(parseFloat);
    return min * 60 + sec; // convert to total seconds
  });

  const total = times.length;
  const fastest = Math.min(...times);
  const average = times.reduce((a, b) => a + b, 0) / total;

  return {
    total,
    fastest: fastest.toFixed(3),
    average: average.toFixed(3),
  };
};
export default getStats;
