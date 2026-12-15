/* Chambit Menu usage data — edit here before presenting.
   All points MUST be for the SAME daily metric, measured on the given date.
   Example SHAPE ONLY (not real data): {date:'YYYY-MM-DD', value:123}
   Do not copy the old 390 "Total users" screenshot into dailyUsers: its metric
   definition is not established as daily unique users.
   Seven consecutive dates are needed to show a real 7-day average.
   This file is loaded locally; no server, fetch, API or analytics credentials.
*/
window.ANALYTICS = {
  metric: 'Daily users',
  unit: 'users / day',
  dailyUsers: [],
      weeklyAverages: [
      { label: 'Week 11', dates: '11.09–11.13', average: 407},
      { label: 'Week 12', dates: '11.16–11.20', average: 307 },
      { label: 'Week 13', dates: '11.23–11.27', average: 346}, 
      { label: 'Week 14', dates: '11.30–12.04', average: 395},
      { label: 'Week 15', dates: '12.07–12.11', average: 433}
    ],
  historicalSnapshot: {
    value: 433,
    label: 'Average Daily Users',
    source: 'Google Analytics'
  }
};
