<?php

class Test {
    public stdClass $x;
}

function test_invalid_prop_type() {
    $test = new Test;
    $test->x = "";
}
function test_invalid_prop_name(string $name) {
    $test = new stdClass;
    $test->$name = null;
}
function test_invalid_obj_type($c) {
    if ($c) {
        $test = new stdClass;
    } else {
        $test = null;
    }
    $test->x = "";
}

try {
    test_invalid_prop_type();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    test_invalid_prop_name("\0");
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    test_invalid_obj_type(false);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
