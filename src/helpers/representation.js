import isPowerOf2 from './isPowerOfTwo';

export const getVisualRepresentation = (bitsArray, convention) => {
  let dataIndex = 1;
  const representation = bitsArray.map((bit, index) => {
    const originalIndex = index;
    const position = index + 1; // 1-based positioning
    const isParity = isPowerOf2(position);
    
    let labelInternet = '';
    let labelStallings = '';
    
    if (isParity) {
      labelInternet = `P${position}`;
      labelStallings = `C${position}`;
    } else {
      labelInternet = `D${dataIndex}`;
      labelStallings = `D${dataIndex}`;
      dataIndex++;
    }

    return {
      bitValue: bit,
      position,
      isParity,
      labelInternet,
      labelStallings,
      originalIndex,
    };
  });

  if (convention === 'stallings') {
    return representation.reverse();
  }

  return representation;
};
