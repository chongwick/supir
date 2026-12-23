<?php
set_error_handler(function($_, $m) {
    throw new Exception($m);
});
try {
    $a = $b;
    NOT_REACHED;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
