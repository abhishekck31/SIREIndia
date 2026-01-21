const DottedMap = require('dotted-map').default || require('dotted-map');

const map = new DottedMap({ height: 200, grid: "diagonal" });

const indiaBounds = {
    lat: { min: 8.0, max: 37.0 },
    lng: { min: 68.0, max: 97.0 }
};

const points = map.getPoints().filter(p =>
    p.lat > indiaBounds.lat.min && p.lat < indiaBounds.lat.max &&
    p.lng > indiaBounds.lng.min && p.lng < indiaBounds.lng.max
);

console.log(`Height 200 (India): Found ${points.length} points`);

if (points.length > 0) {
    console.log("Sample point:", points[0]);
}

const karnatakaPoints = points.filter(p =>
    p.lat > 11.0 && p.lat < 19.0 &&
    p.lng > 73.5 && p.lng < 79.5
);
console.log(`Height 200 (Karnataka): Found ${karnatakaPoints.length} points`);
