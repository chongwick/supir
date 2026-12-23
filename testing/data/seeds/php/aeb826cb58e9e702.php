<?php
// Skip when JIT was completely disabled at runtime.
if (($status = opcache_get_status()) === false || ($status['jit']['enabled'] ?? true)) {
    ini_set('opcache.jit', 'tracing');
}
class Test {
}
$appendProp2 = (function() {
})->bindTo($test, Test::class);
$appendProp2();
?>
