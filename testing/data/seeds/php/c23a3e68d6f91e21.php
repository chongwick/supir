<?php

use Random\Engine\Xoshiro256StarStar;

$engine = new Xoshiro256StarStar(1234);

for ($i = 0; $i < 10_000; $i++) {
    $engine->generate();
}

$engine->jump();
$engine->jumpLong();

var_dump(bin2hex($engine->generate()));

?>
