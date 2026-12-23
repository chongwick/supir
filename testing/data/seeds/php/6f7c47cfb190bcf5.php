<?php
echo "*** Testing array_reduce() : variation - object callbacks ***\n";

class A {
  static function adder($a, $b) {return $a + $b;}
  public function adder2($a, $b) {return $a + $b;}
}

$array = array(1);

echo "\n--- Static method callback ---\n";
var_dump(array_reduce($array, array("A", "adder")));

echo "\n--- Instance method callback ---\n";
var_dump(array_reduce($array, array(new A(), "adder2")));

?>
