export function getImperialHeight(feets: number, inches: number) {
  return feets * 12 + inches;
}

export function getImperialWeight(stones: number, pounds: number) {
  return (stones * 14 + pounds) * 703;
}

export function getImperialWeightFromPounds(totalPounds: number) {
  const roundedPounds = Math.round(totalPounds * 10) / 10;
  const stones = Math.floor(roundedPounds / 14);
  const pounds = Number((roundedPounds % 14).toFixed(1));

  return { stones, pounds };
}
