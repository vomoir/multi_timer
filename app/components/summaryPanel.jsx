import { useState, useEffect } from 'react';
const stats = getStats();

<div className="summary-panel">
  <p>Total Attempts: {stats.total}</p>
  <p>Fastest Time: {stats.fastest}s</p>
  <p>Average Time: {stats.average}s</p>
</div>;
