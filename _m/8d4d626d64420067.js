
const ctx = document.getElementById('solarPanelEfficiencyChart');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Lower Typical Value', 'Midpoint of Typical Range', 'Upper Typical Value'],
    datasets: [
      {
        label: 'Rigid Panels',
        data: [20, 21.5, 23],
        backgroundColor: 'rgba(37, 99, 235, 0.82)',
        borderColor: '#2563eb',
        borderWidth: 1,
        borderRadius: 5
      },
      {
        label: 'Flexible Panels',
        data: [13, 15.5, 18],
        backgroundColor: 'rgba(245, 158, 11, 0.82)',
        borderColor: '#f59e0b',
        borderWidth: 1,
        borderRadius: 5
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 3,
    plugins: {
      title: {
        display: true,
        text: 'Typical Solar Module Efficiency Comparison in 2026',
        color: '#111827',
        font: {
          size: 19,
          weight: '600'
        },
        padding: {
          bottom: 18
        }
      },
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 18
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return context.dataset.label + ': ' + context.parsed.y + '% efficiency';
          }
        }
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Reference Point Within the Typical Efficiency Range'
        },
        grid: {
          display: false
        }
      },
      y: {
        beginAtZero: true,
        max: 25,
        title: {
          display: true,
          text: 'Module Efficiency (%)'
        },
        ticks: {
          callback: function(value) {
            return value + '%';
          }
        }
      }
    }
  }
});
