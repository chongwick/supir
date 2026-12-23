<?php
class P {}

function f() {
    $o = new P;
    return isset($o[1]);
}

function g() {
    $o = new P;
    return empty($o[1]);
}

try {
    var_dump(f());
} catch (Error $e) {
    echo $e->getMessage(), "\n";
}
try {
    var_dump(g());
} catch (Error $e) {
    echo $e->getMessage(), "\n";
}
?>
