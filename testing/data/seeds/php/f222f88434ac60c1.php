<?php
echo "*** Testing array_product() : variation - using non numeric values ***\n";

class A {
  static function help() { echo "hello\n"; }
}

$types = array("boolean (true)" => true, "boolean (false)" => false,
       "string" => "hello", "numeric string" =>  "12",
       "resource" => STDERR, "object" => new A(), "null" => null,
       "array" => array(3,2));

foreach ($types as $desc => $type) {
  echo $desc, "\n";
  var_dump(array_product([1, $type]));
  echo "\n";
}

?>
