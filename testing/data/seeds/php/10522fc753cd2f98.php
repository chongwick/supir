<?php

$closure = fn (string $str) => "hello {$str}";

echo "from object:\n";
$methods = get_class_methods($closure);
sort($methods);
print_r($methods);

echo "from class name:\n";
$methods = get_class_methods('Closure');
sort($methods);
print_r($methods);

echo "unrelated class unaffected:\n";
class NoInvoke { public function foo() {} }
print_r(get_class_methods('NoInvoke'));

?>
