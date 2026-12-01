
  new Chart(document.getElementById('solarTechnologyChart'), {
    type: 'bar',
    data: {
      labels: ['Monocrystalline', 'Polycrystalline'],
      datasets: [
        {
          label: 'Typical module efficiency (%)',
          data: [21.5, 17.5],
          backgroundColor: '#2563eb',
          borderColor: '#1d4ed8',
          borderWidth: 1,
          yAxisID: 'y'
        },
        {
          label: 'Temperature coefficient magnitude (%/°C)',
          data: [0.35, 0.40],
          backgroundColor: '#f59e0b',
          borderColor: '#d97706',
          borderWidth: 1,
          yAxisID: 'y1'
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
          position: 'top'
        },
        title: {
          display: true,
          text: 'Representative Datasheet Values: Mono vs Polycrystalline Modules',
          font: {
            size: 17,
            weight: '600'
          },
          padding: {
            bottom: 18
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const value = context.parsed.y;
              return context.dataset.label.includes('efficiency')
                ? context.dataset.label + ': ' + value + '%'
                : context.dataset.label + ': ' + value + '%/°C';
            }
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Cell technology'
          },
          grid: {
            display: false
          }
        },
        y: {
          beginAtZero: true,
          suggestedMax: 25,
          title: {
            display: true,
            text: 'Module efficiency (%)'
          }
        },
        y1: {
          beginAtZero: true,
          suggestedMax: 0.5,
          position: 'right',
          title: {
            display: true,
            text: 'Temperature coefficient magnitude (%/°C)'
          },
          grid: {
            drawOnChartArea: false
          }
        }
      }
    }
  });
