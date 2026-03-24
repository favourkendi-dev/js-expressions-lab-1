//! Start by creating the variables for the data recorded
const day1TempF = 32;

const day2TempC = 25;

const day3TempF = 70;

const day4TempC = 18;

const day5TempF = 80;

const day6TempC = 15;

const day7TempF = 72;

const day8TempC = 28;

const day9TempF = 68;

const day10TempC = 20;

const day11TempF = 75;

const day12TempC = 23;

const day13TempF = 82;

const day14TempC = 30;

const day15TempF = 65;

const day16TempC = 22;

const day17TempF = 77;

const day18TempC = 26;

const day19TempF = 78;

const day20TempC = 24;

const day21TempF = 73;

const day22TempC = 21;

const day23TempF = 79;

const day24TempC = 27;

const day25TempF = 71;

const day26TempC = 19;

const day27TempF = 74;

const day28TempC = 17;

const day29TempF = 76;

const day30TempC = 29;




//* Then work on the conversion of the temperature from Celsius to Fahrenheit (or viceversa)

// Conversion from Celsius to Fahrenheit

const day1F = 32;

const day2F= 77;

const day3F = 70;

const day4F = 64.4;

const day5F = 80;

const day6F = 59;

const day7F= 72;

const day8F= 82.4;

const day9F= 68;

const day10F = 68;

const day11F= 75;

const day12F = 73.4;

const day13F = 82;

const day14F = 86;

const day15F = 65;

const day16F= 71.6;

const day17F = 77;

const day18F = 78.8;

const day19F = 78;

const day20F = 75.2;

const day21F = 73;

const day22F = 69.8;

const day23F = 79;

const day24F = 80.6;

const day25F = 71;

const day26F = 66.2;

const day27F = 74;

const day28F = 62.6;

const day29F = 76;

const day30F = 84.2;

//Conversion from Farenheit to Celsius
const day1C = 0;

const day2C= 25;

const day3C = 21.11;

const day4C = 18;

const day5C = 26.67;

const day6C = 15;

const day7C= 22.22;

const day8C= 28;

const day9C= 20;

const day10C = 20;

const day11C= 23.89;

const day12C = 23;

const day13C = 27.78;

const day14C = 30;

const day15C = 18.33;

const day16C = 22;

const day17C = 25;

const day18C = 26;

const day19C = 25.56;

const day20C = 24;

const day21C = 22.78;

const day22C = 21;

const day23C = 26.11;

const day24C= 27;

const day25C = 21.67;

const day26C = 19;

const day27C = 23.33;

const day28C = 17;

const day29C = 24.44;

const day30C = 29;



//! Start the calculation of the total temperatures

let tot_temperature_in_fahrenheit = 2171.2;

let tot_temperature_in_celsius = 672.8888888888889;
//* Then apply the conversion to calculate the total in the other unit of measurement
//* Call the variables: tot_temperature_in_fahrenheit and tot_temperature_in_celsius

//! Start the calculation of the average temperatures
//* Call the variables: avg_temperature_in_fahrenheit and avg_temperature_in_celsius

let avg_temperature_in_fahrenheit = 72.37333333333333;

let avg_temperature_in_celsius = 22.42962962962963;

//! Console.log the results for your own inspection if you'd like

console.log(tot_temperature_in_fahrenheit);

console.log(tot_temperature_in_celsius);

console.log(avg_temperature_in_fahrenheit);

console.log(avg_temperature_in_celsius);
//! After creating the four variables mentioned above, uncomment the following lines
//* This way you can export them to the test file, this is essential for the tests to work

module.exports = {
      tot_temperature_in_fahrenheit,
      avg_temperature_in_fahrenheit,
      avg_temperature_in_celsius
};
