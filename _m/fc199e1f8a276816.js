
    const ctx = document.getElementById('bifacialGainChart');

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: [
          'Rear irradiance: 100 W/m²',
          'Rear irradiance: 200 W/m²',
          'Rear irradiance: 300 W/m²'
        ],
        datasets: [{
          label: 'Modeled bifacial energy gain',
          data: [7, 14, 21],
          backgroundColor: ['#60a5fa', '#2563eb', '#1d4ed8'],
          borderColor: '#1e3a8a',
          borderWidth: 1,
          borderRadius: 5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 3,
        plugins: {
          title: {
            display: true,
            text: 'Modeled Energy Gain from Rear-Side Irradiance',
            font: {
              size: 20,
              weight: '600'
            },
            padding: {
              bottom: 18
            }
          },
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return context.parsed.y + '% modeled gain';
              }
            }
          }
        },
        scales: {
          x: {
            title: {
              display: true,
              text: 'Rear-Side Irradiance Scenario'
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
              text: 'Modeled Energy Gain (%)'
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
  