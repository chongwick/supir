<?php

$a = array();
$b = "";

try {
    var_dump(preg_replace_callback_array(array("xx" => "s"), $a, -1, $b));
} catch (\TypeError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}


var_dump($b);
function f() {
    static $count = 1;
    throw new Exception($count);
}

var_dump(preg_replace_callback_array(array('/\w' => 'f'), 'z'));

try {
    var_dump(preg_replace_callback_array(array('/\w/' => 'f', '/.*/' => 'f'), 'z'));
} catch (Exception $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

echo "Done\n";
?>
