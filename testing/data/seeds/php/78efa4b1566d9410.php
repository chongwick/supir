<?php
$base = memory_get_usage();
register_shutdown_function(function () use ($base) {
    var_dump(memory_get_usage() - $base < 100000);
});
function trigger(): void {
    $needle = str_repeat('A', 500000);
    str_ireplace($needle, str_repeat('b', 1000000), str_repeat('a', 1000000));
}
trigger();
?>
