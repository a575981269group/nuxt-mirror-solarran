
new Chart(document.getElementById('solarWiringChart'), {
  type: 'line',
  data: {
    labels: ['1 panel', '2 panels', '3 panels', '4 panels'],
    datasets: [
      {
        label: 'Series voltage (V)',
        data: [20, 40, 60, 80],
        yAxisID: 'voltage',
        borderColor: '#2563eb',
        backgroundColor: '#2563eb',
        tension: 0.2
      },
      {
        label: 'Parallel voltage (V)',
        data: [20, 20, 20, 20],
        yAxisID: 'voltage',
        borderColor: '#93c5fd',
        backgroundColor: '#93c5fd',
        borderDash: [6, 4],
        tension: 0.2
      },
      {
        label: 'Series current (A)',
        data: [5, 5, 5, 5],
        yAxisID: 'current',
        borderColor: '#ea580c',
        backgroundColor: '#ea580c',
        tension: 0.2
      },
      {
        label: 'Parallel current (A)',
        data: [5, 10, 15, 20],
        yAxisID: 'current',
        borderColor: '#fdba74',
        backgroundColor: '#fdba74',
        borderDash: [6, 4],
        tension: 0.2
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 3,
    interaction: {
      mode: 'index',
      intersect: false
    },
    plugins: {
      title: {
        display: true,
        text: 'Voltage and Current by Wiring Configuration'
      },
      tooltip: {
        mode: 'index',
        intersect: false
      }
    },
    scales: {
      voltage: {
        type: 'linear',
        position: 'left',
        min: 0,
        max: 90,
        title: {
          display: true,
          text: 'Voltage (V)'
        }
      },
      current: {
        type: 'linear',
        position: 'right',
        min: 0,
        max: 22,
        title: {
          display: true,
          text: 'Current (A)'
        },
        grid: {
          drawOnChartArea: false
        }
      }
    }
  }
});
