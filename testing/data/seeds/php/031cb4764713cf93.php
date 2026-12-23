<?php

class Test {
    public function __call($name, $args) {
        echo "__call()\n";
    }
}

$name = "foo" . ($x = "bar");
$cb = [new Test, $name];
array_map($cb, []);
array_map($cb, [], []);
try {
    array_map($cb, null);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    array_map($cb, null, null);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
array_filter([], $cb);
array_reduce([], $cb);

$array = [];
array_walk($array, $cb);
array_walk_recursive($array, $cb);
usort($array, $cb);

try {
    preg_replace_callback('/./', $cb, new stdClass);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
===DONE===
