function seq(fn) {
  if (typeof fn === 'number') return fn;
  const fns = [fn];

  function next(arg) {
    if (typeof arg === 'number') {
      return fns.reduceRight((acc, cur) => cur(acc), arg);
    }
    fns.push(arg);
    return next;
  }

  return next;
}