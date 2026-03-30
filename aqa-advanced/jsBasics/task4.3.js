const radius = 4;
const height = 6;
const cylVol = Math.PI * Math.pow(radius, 2) * height;
console.log(cylVol);
const roundedVol = Math.round(cylVol * 100) / 100;
console.log(roundedVol);