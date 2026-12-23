function MyError() {}

assertThrows(function() {
  Object.prototype.hasOwnProperty.call(null, {
    toString() {
      throw new MyError();
    }
  });
}, MyError);
