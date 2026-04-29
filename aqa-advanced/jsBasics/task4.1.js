const radius = 5;
const circleArea = Math.PI * Math.pow(radius, 2);
console.log(circleArea);
const roundedArea = Math.round(circleArea * 100) / 100;
console.log(roundedArea);