<?php
echo "*** Testing get_defined_constants() : basic functionality ***\n";

var_dump(gettype(get_defined_constants(true)));
var_dump(gettype(get_defined_constants()));

$arr1 = get_defined_constants(false);
$arr2 = get_defined_constants();
var_dump(array_diff_key($arr1, $arr2));

$n1 = count(get_defined_constants());
define("USER_CONSTANT", "test");
$arr2 = get_defined_constants();
$n2 = count($arr2);

if ($n2 == $n1 + 1 && array_key_exists("USER_CONSTANT", $arr2)) {
    echo "TEST PASSED\n";
} else {
    echo "TEST FAILED\n";
}

?>
