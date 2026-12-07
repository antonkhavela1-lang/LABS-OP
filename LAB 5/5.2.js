function array() {
  const data = [];

  function get(index) {
    return data[index];
  }

  get.push = function(value) {
    data.push(value);
  };

  get.pop = function() {
    return data.pop();
  };

  return get;
}