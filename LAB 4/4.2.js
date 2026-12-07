function sumForOf(...args) {
  let res = 0;
  for (const num of args) {
    res += num;
  }
  return res;
}