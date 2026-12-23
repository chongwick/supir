const obj = {
  toString() {
    throw obj;
  }
};
throw obj;
