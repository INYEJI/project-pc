Chart.register(ChartDataLabels); 
Chart.defaults.font = { family: "'Noto Sans KR', sans-serif", size: 16 };

 //(1) 1번 차트 생성
 const data_balance = {
        labels:  [
         '26기','25기','24기','23기','22기'
      ],
        datasets: [{
          label: '자산총계',
          data: [217811, 192440, 177459, 155347, 143408],
          backgroundColor: [
            '#e00718'
          ]
        },
        {
          label: '부채총계',
          data: [22454 ,15555 ,17433 ,13137, 13103],
          backgroundColor: [
            '#1b3a6b'
          ]
        },
        {
          label: '자본총계',
          data: [195356, 176885,160026, 142211,130305],
          backgroundColor: [
            '#efe6da']
          }
        ]
    };
            
      const config_balance = {
        type: 'bar',
        data: data_balance,
        options: {
            responsive: true,
            maintainAspectRatio: false,          // 컨테이너 높이(CSS)를 따르게
            layout: { padding: { top: 4, bottom: 4 } },

            plugins: {
            /* 제목 : 좌측 상단 */
            title: {
                display: true,
                text: '자산 · 부채 · 자본 추이',
                align: 'start',                  // 'start' | 'center' | 'end'
                position: 'top',
                color: '#1b3a6b',
                font: {size: 20, weight: '700' },
                padding: { top: 0, bottom: 4 }
            },

            /* 단위 캡션 : 제목 아래 */
            subtitle: {
                display: true,
                text: '[단위: 백만원]',
                align: 'end',                    // 우측 정렬 → 이미지와 동일
                color: '#8b857c',
                font: {size: 13, weight: '400' },
                padding: { bottom: 18 }
            },

            /* 범례 : 하단 중앙 */
            legend: {
                display: true,
                position: 'bottom',              // 'top' | 'bottom' | 'left' | 'right'
                align: 'center',
                labels: {
                boxWidth: 13,
                boxHeight: 13,
                borderRadius: 0,
                useBorderRadius: true,
                padding: 22,
                color: '#1a1718',
                font: {size: 13.5 }
                }
            },

            tooltip: {
                backgroundColor: '#1b3a6b',
                titleFont: {size: 13 },
                bodyFont: {size: 13 },
                padding: 12,
                displayColors: true,
                callbacks: {
                label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y.toLocaleString()} 백만원`
                }
            },

            datalabels: {
                anchor: 'end',            // 막대 끝 기준
                align: 'end',             // 그 바깥쪽에 표시
                offset: 4,
                clamp: true,              // 차트 영역 밖으로 잘리지 않게
                color: '#5d5754',
                font: {size: 11.5, weight: '500' },
                formatter: (v) => v.toLocaleString(),
                display: (ctx) => ctx.dataset.data[ctx.dataIndex] > 0   // 0값은 숨김
              }
            },

            scales: {
            y: {
                beginAtZero: true,
                border: { display: false },
                grid: { color: '#e3ddd5', drawTicks: false },
                ticks: {
                color: '#a8a29a',
                padding: 10,
                font: {size: 12 },
                callback: (v) => v.toLocaleString()   // 250,000 형태
                }
                // title: { display: true, text: '단위: 백만원' }  // 축 제목으로 넣고 싶으면 이것도 가능
            },
            x: {
                grid: { display: false },
                border: { color: '#d6cfc6' },
                ticks: {
                color: '#1a1718',
                padding: 8,
                font: {size: 13, weight: '500' }
                }
            }
            },

            datasets: { bar: { barPercentage: 0.62, categoryPercentage: 0.7, maxBarThickness: 26 } }
        }
        };

      const balance = new Chart(
            document.getElementById('balance'),
            config_balance
      );


//(2) 2번 차트 생성
const data_income = {
        labels:  [
         '26기','25기','24기','23기','22기'
      ],
        datasets: [{
          label: '매출액',
          data: [132184,119014,97105, 85033, 87931],
          backgroundColor: [
            '#e00718'
          ]
        },
        {
          label: '영업이익',
          data: [	28775, 24653, 25307, 21439, 22431],
          backgroundColor: [
            '#1b3a6b'
          ]
        },
        {
          label: '당기순이익',
          data: [27823 ,23065 ,23213 ,17027	,17713],
          backgroundColor: [
            '#efe6da'
          ]
        }
      ]
      };

      const config_income = {
        type: 'bar',
        data: data_income,
        options: {
            responsive: true,
            maintainAspectRatio: false,          // 컨테이너 높이(CSS)를 따르게
            layout: { padding: { top: 4, bottom: 4 } },

            plugins: {
            /* 제목 : 좌측 상단 */
            title: {
                display: true,
                text: '매출액 · 영업이익 · 당기순이익 추이',
                align: 'start',                  // 'start' | 'center' | 'end'
                position: 'top',
                color: '#1b3a6b',
                font: {size: 20, weight: '700' },
                padding: { top: 0, bottom: 4 }
            },

            /* 단위 캡션 : 제목 아래 */
            subtitle: {
                display: true,
                text: '[단위: 백만원]',
                align: 'end',                    // 우측 정렬 → 이미지와 동일
                color: '#8b857c',
                font: {size: 13, weight: '400' },
                padding: { bottom: 18 }
            },

            /* 범례 : 하단 중앙 */
            legend: {
                display: true,
                position: 'bottom',              // 'top' | 'bottom' | 'left' | 'right'
                align: 'center',
                labels: {
                boxWidth: 13,
                boxHeight: 13,
                borderRadius: 0,
                useBorderRadius: true,
                padding: 22,
                color: '#1a1718',
                font: {size: 13.5 }
                }
            },

            tooltip: {
                backgroundColor: '#1b3a6b',
                titleFont: {size: 13 },
                bodyFont: {size: 13 },
                padding: 12,
                displayColors: true,
                callbacks: {
                label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y.toLocaleString()} 백만원`
                }
            },

            datalabels: {
                anchor: 'end',            // 막대 끝 기준
                align: 'end',             // 그 바깥쪽에 표시
                offset: 4,
                clamp: true,              // 차트 영역 밖으로 잘리지 않게
                color: '#5d5754',
                font: {size: 11.5, weight: '500' },
                formatter: (v) => v.toLocaleString(),
                display: (ctx) => ctx.dataset.data[ctx.dataIndex] > 0   // 0값은 숨김
              }
            },

            scales: {
            y: {
                beginAtZero: true,
                border: { display: false },
                grid: { color: '#e3ddd5', drawTicks: false },
                ticks: {
                color: '#a8a29a',
                padding: 10,
                font: {size: 12 },
                callback: (v) => v.toLocaleString()   // 250,000 형태
                }
                // title: { display: true, text: '단위: 백만원' }  // 축 제목으로 넣고 싶으면 이것도 가능
            },
            x: {
                grid: { display: false },
                border: { color: '#d6cfc6' },
                ticks: {
                color: '#1a1718',
                padding: 8,
                font: {size: 13, weight: '500' }
                }
            }
            },

            datasets: { bar: { barPercentage: 0.62, categoryPercentage: 0.7, maxBarThickness: 26 } }
        }
        };

        const income = new Chart(
            document.getElementById('income'),
            config_income
      );


//(3) 3번 차트 생성
const data_ratio = {
        labels:  [
         '26기','25기','24기','23기','22기'
      ],
        datasets: [{
          label: '영업이익률',
          data: [26, 25, 26, 21, 22],
          backgroundColor: [
            '#e00718'
          ]
        },
        {
          label: '순이익률',
          data: [11.3,	10.6,	9.8,	9.0,	8.3],
          backgroundColor: [
            '#1b3a6b'
          ]
        },
        {
          label: '부채비율',
          data: [10,9,11,9,11],
          backgroundColor: [
            '#efe6da'
          ]
        }
      ]
      };

      const config_ratio = {
        type: 'bar',
        data: data_ratio,
        options: {
            responsive: true,
            maintainAspectRatio: false,          // 컨테이너 높이(CSS)를 따르게
            layout: { padding: { top: 4, bottom: 4 } },

            plugins: {
            /* 제목 : 좌측 상단 */
            title: {
                display: true,
                text: '수익성 · 안정성 지표 추이',
                align: 'start',                  // 'start' | 'center' | 'end'
                position: 'top',
                color: '#1b3a6b',
                font: {size: 20, weight: '700' },
                padding: { top: 0, bottom: 4 }
            },

            /* 단위 캡션 : 제목 아래 */
            subtitle: {
                display: true,
                text: '[단위: %]',
                align: 'end',                    // 우측 정렬 → 이미지와 동일
                color: '#8b857c',
                font: {size: 13, weight: '400' },
                padding: { bottom: 18 }
            },

            /* 범례 : 하단 중앙 */
            legend: {
                display: true,
                position: 'bottom',              // 'top' | 'bottom' | 'left' | 'right'
                align: 'center',
                labels: {
                boxWidth: 13,
                boxHeight: 13,
                borderRadius: 0,
                useBorderRadius: true,
                padding: 22,
                color: '#1a1718',
                font: {size: 13.5 }
                }
            },

            tooltip: {
                backgroundColor: '#1b3a6b',
                titleFont: {size: 13 },
                bodyFont: {size: 13 },
                padding: 12,
                displayColors: true,
                callbacks: {
                label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y.toLocaleString()} %`
                }
            },

            datalabels: {
                anchor: 'end',            // 막대 끝 기준
                align: 'end',             // 그 바깥쪽에 표시
                offset: 4,
                clamp: true,              // 차트 영역 밖으로 잘리지 않게
                color: '#5d5754',
                font: {size: 11.5, weight: '500' },
                formatter: (v) => v.toLocaleString(),
                display: (ctx) => ctx.dataset.data[ctx.dataIndex] > 0   // 0값은 숨김
              }
            },

            scales: {
            y: {
                beginAtZero: true,
                border: { display: false },
                grid: { color: '#e3ddd5', drawTicks: false },
                ticks: {
                color: '#a8a29a',
                padding: 10,
                font: {size: 12 },
                callback: (v) => v.toLocaleString()   // 250,000 형태
                }
                // title: { display: true, text: '단위: 백만원' }  // 축 제목으로 넣고 싶으면 이것도 가능
            },
            x: {
                grid: { display: false },
                border: { color: '#d6cfc6' },
                ticks: {
                color: '#1a1718',
                padding: 8,
                font: {size: 13, weight: '500' }
                }
            }
            },

            datasets: { bar: { barPercentage: 0.62, categoryPercentage: 0.7, maxBarThickness: 26 } }
        }
        };

        const ratio = new Chart(
            document.getElementById('ratio'),
            config_ratio
      );