<?php

$foo = new class {
    public self $v;
};

try {
    $foo->v = 0;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
