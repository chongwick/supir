(function testLoadIC() {
  function loadIC(obj) {
    return obj.field;
  }

  __native_EnsureFeedbackVectorForFunction(loadIC);

  var obj = {field: 'hello'};
  loadIC(obj);
  loadIC(obj);
  loadIC(obj);
})();

(function testStoreIC() {
  function storeIC(obj, value) {
    return obj.field = value;
  }

  __native_EnsureFeedbackVectorForFunction(storeIC);

  var obj = {field: 'hello'};
  storeIC(obj, 'world');
  storeIC(obj, 'world');
  storeIC(obj, 'world');
})();

(function testKeyedLoadIC() {
  function keyedLoadIC(obj, field) {
    return obj[field];
  }

  __native_EnsureFeedbackVectorForFunction(keyedLoadIC);

  var obj = {field: 'hello'};
  keyedLoadIC(obj, 'field');
  keyedLoadIC(obj, 'field');
  keyedLoadIC(obj, 'field');
})();

(function testKeyedStoreIC() {
  function keyedStoreIC(obj, field, value) {
    return obj[field] = value;
  }

  __native_EnsureFeedbackVectorForFunction(keyedStoreIC);

  var obj = {field: 'hello'};
  keyedStoreIC(obj, 'field', 'world');
  keyedStoreIC(obj, 'field', 'world');
  keyedStoreIC(obj, 'field', 'world');
})();
