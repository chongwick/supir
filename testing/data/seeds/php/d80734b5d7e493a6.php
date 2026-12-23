<?php
/*
* Trying different keys in $input array argument
*/

echo "*** Testing array_flip() : different keys for 'input' array argument ***\n";

$input = array(
  // default key
  'one',  //expected: default key 0, value will be replaced by 'bool_key2'

  // numeric keys
  1 => 'int_key', // expected: value will be replaced by 'bool_key1'
  -2 => 'negative_key',
  012 => 'octal_key',
  0x34 => 'hex_key',

  // string keys
  'key' => 'string_key1',
  "two" => 'string_key2',
  '' => 'string_key3',
  "" => 'string_key4',
  " " => 'string_key5',

  // bool keys
  true => 'bool_key1',
  false => 'bool_key2',

  // binary key
  "a".chr(0)."b" => 'binary_key1',
  b"binary" => 'binary_key2',
);

var_dump( array_flip($input) );

echo "Done"
?>
