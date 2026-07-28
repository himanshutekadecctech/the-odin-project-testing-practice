export default function analyzeArray(numbers) {
  const total = numbers.reduce((sum, number) => sum + number, 0);

  return {
    average: total / numbers.length,
    min: Math.min(...numbers),
    max: Math.max(...numbers),
    length: numbers.length,
  };
}
