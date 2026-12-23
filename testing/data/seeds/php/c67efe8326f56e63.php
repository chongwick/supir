<?php
function get_value() {
    return 0;
}
function test() {
    match(get_value()) {
        false => $a,
        true => $b,
    };
}
try {
    test();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
