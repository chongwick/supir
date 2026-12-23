<?php

use Random\Engine\Mt19937;

$engine = new Mt19937(1234);

for ($i = 0; $i < 10_000; $i++) {
    $engine->generate();
}

var_dump(bin2hex($engine->generate()));

?>
