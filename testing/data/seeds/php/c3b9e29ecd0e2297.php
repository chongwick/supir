<?php
try {
    define('::', true);
} catch (ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    constant('::');
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
