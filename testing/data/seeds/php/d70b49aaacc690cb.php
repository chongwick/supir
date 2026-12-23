<?php

class A  {
    const B = 1;
}
try {
    constant('A::B1');
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
