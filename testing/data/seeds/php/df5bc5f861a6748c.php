<?php

use Random\Engine\Mt19937;
use Random\Engine\PcgOneseq128XslRr64;
use Random\Randomizer;

try {
    $r = new Randomizer(new Mt19937());
    $r->__unserialize([['engine' => new PcgOneseq128XslRr64()]]);
} catch (Exception $error) {
    echo $error::class, ': ', $error->getMessage(), "\n";
}
var_dump($r->engine::class);

?>
