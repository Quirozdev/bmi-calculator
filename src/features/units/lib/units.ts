export function getImperialHeight(feets: number, inches: number) {
  return feets * 12 + inches;
}

export function getImperialWeight(stones: number, pounds: number) {
  return (stones * 14 + pounds) * 703;
}

export function getImperialHeightFromInches(totalInches: number) {
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;

  return { feet, inches };
}

export function getImperialWeightFromPounds(totalPounds: number) {
  const stones = Math.floor(totalPounds / 14);
  const pounds = totalPounds % 14;

  return { stones, pounds: Math.floor(pounds) };
}
