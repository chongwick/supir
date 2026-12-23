<?php

use Random\Randomizer;
use Random\Engine\Xoshiro256StarStar;

$randomizer = new Randomizer(new Xoshiro256StarStar());

try {
    var_dump($randomizer->nextInt());
} catch (Random\RandomException $e) {
    echo $e->getMessage(), PHP_EOL;
}

?>
