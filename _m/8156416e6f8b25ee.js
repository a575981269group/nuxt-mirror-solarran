
const ctx = document.getElementById('snowSolarChart');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['0 cm', '2 cm', '5 cm', '10 cm', '15 cm'],
    datasets: [
      {
        label: '15° panel · Clear',
        data: [3.8, 2.9, 1.7, 0.5, 0.2],
        backgroundColor: '#2563eb'
      },
      {
        label: '30° panel · Clear',
        data: [3.8, 3.3, 2.4, 1.0, 0.3],
        backgroundColor: '#16a34a'
      },
      {
        label: '45° panel · Clear',
        data: [3.8, 3.5, 2.9, 1.5, 0.6],
        backgroundColor: '#f59e0b'
      },
      {
        label: '15° panel · Cloudy',
        data: [1.4, 1.1, 0.7, 0.2, 0.1],
        backgroundColor: '#93c5fd'
      },
      {
        label: '30° panel · Cloudy',
        data: [1.4, 1.2, 0.9, 0.3, 0.1],
        backgroundColor: '#86efac'
      },
      {
        label: '45° panel · Cloudy',
        data: [1.4, 1.3, 1.0, 0.5, 0.2],
        backgroundColor: '#fcd34d'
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
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 14
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return context.dataset.label + ': ' + context.raw + ' kWh/kWp/day';
          }
        }
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Snow depth on panel'
        },
        grid: {
          display: false
        }
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Daily energy output (kWh/kWp)'
        }
      }
    }
  }
});
