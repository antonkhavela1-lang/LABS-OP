function ages(persons) {
  const res = {};
  for (const key in persons) {
    res[key] = persons[key].died - persons[key].born;
  }
  return res;
}