var fast_array = ['a', 'b'];
var array = fast_array.concat(fast_array);

assertTrue(__native_HasObjectElements(fast_array));
assertTrue(__native_HasObjectElements(array));
