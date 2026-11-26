const markerData = [
    ['본사', 'head', 78.30, 33.12],
    ['미국', 'head', 16.13, 31.41],
    ['유럽', 'head', 45.58, 23.55],

    ['멕시코', 'export', 14.47, 42.83],
    ['러시아', 'export', 56.69, 18.55],
    ['카자흐스탄', 'export', 61.69, 24.98],
    ['파키스탄', 'export', 62.24, 37.83],
    ['요르단', 'export', 52.80, 37.12],
    ['쿠웨이트', 'export', 55.99, 38.33],
    ['UAE', 'export', 57.80, 42.12],
    ['중국', 'export', 71.97, 34.26],
    ['홍콩', 'export', 74.52, 43.33],
    ['베트남', 'export', 72.24, 47.83],
    ['태국', 'export', 70.86, 48.54],
    ['말레이시아', 'export', 71.13, 56.40],
    ['싱가포르', 'export', 71.63, 58.29],
    ['인도네시아', 'export', 74.19, 60.68],
    ['호주', 'export', 80.02, 77.11]
];

const markerContainer = document.querySelector('.map_marker');

markerData.forEach(([name, type, left, top], index) => {
    const marker = document.createElement('span');

    marker.type = 'span';
    marker.className = `marker marker--${type}`;
    marker.style.left = `${left}%`;
    marker.style.top = `${top}%`;
    marker.title = name;

    markerContainer.appendChild(marker);
});
