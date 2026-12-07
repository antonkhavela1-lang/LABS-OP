function contract(fn, ...types) {
  return function(...args) {
    for (let i = 0; i < args.length; i++) {
      const argType = types[i];
      const expected = argType.name.toLowerCase();
      if (typeof args[i] !== expected) {
        throw new TypeError(`Argument type ${expected} expected`);
      }
    }

    const res = fn(...args);
    const resType = types[types.length - 1];
    const expectedRes = resType.name.toLowerCase();
    if (typeof res !== expectedRes) {
      throw new TypeError(`Result type ${expectedRes} expected`);
    }

    return res;
  };
}