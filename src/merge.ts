export const merge = (
  collection1: number[], //sorted from max to min
  collection2: number[], //sorted from min(0) to max
  collection3: number[] //sorted from min(0) to max
): number[] => {
  const result: number[] = [];

  let col1Index = collection1.length - 1;
  let col2Index = 0;
  let col3Index = 0;

  const totalLength =
    collection1.length + collection2.length + collection3.length;

  for (let count = 0; count < totalLength; count++) {
    let c1 = col1Index >= 0 ? collection1[col1Index] : Infinity;
    let c2 = col2Index < collection2.length ? collection2[col2Index] : Infinity;
    let c3 = col3Index < collection3.length ? collection3[col3Index] : Infinity;

    if (c1 <= c2 && c1 <= c3) {
      result.push(c1);
      col1Index--;
    } else if (c2 <= c1 && c2 <= c3) {
      result.push(c2);
      col2Index++;
    } else {
      result.push(c3);
      col3Index++;
    }
  }

  return result;
};
