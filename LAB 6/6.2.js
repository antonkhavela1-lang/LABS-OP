const compose = (...fns) => {
  const handlers = [];

  const composed = (x) => {
    let res = x;
    try {
      for (let i = fns.length - 1; i >= 0; i--) {
        res = fns[i](res);
      }
      return res;
    } catch (e) {
      for (const handler of handlers) {
        handler(e);
      }
      return undefined;
    }
  };

  composed.on = (name, handler) => {
    if (name === 'error') {
      handlers.push(handler);
    }
  };

  return composed;
};