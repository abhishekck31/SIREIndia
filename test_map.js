const DottedMap = require('dotted-map').default || require('dotted-map');

const map = new DottedMap({ height: 100, grid: "diagonal" }); // Lower res for test

const bounds = {
    lat: { min: 11.0, max: 19.0 },
    lng: { min: 73.5, max: 79.5 }
};

const points = map.getPoints().filter(p =>
    p.lat > bounds.lat.min && p.lat < bounds.lat.max &&
    p.lng > bounds.lng.min && p.lng < bounds.lng.max
);

console.log(`Height 100: Found ${points.length} points`);

const mapHigh = new DottedMap({ height: 1000, grid: "diagonal" });
const pointsHigh = mapHigh.getPoints().filter(p =>
    p.lat > bounds.lat.min && p.lat < bounds.lat.max &&
    p.lng > bounds.lng.min && p.lng < bounds.lng.max
);
console.log(`Height 1000: Found ${pointsHigh.length} points`);
