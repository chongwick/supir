<?php

use Random\Engine\PcgOneseq128XslRr64;

$engine = new PcgOneseq128XslRr64(1234);

for ($i = 0; $i < 10_000; $i++) {
    $engine->generate();
}

$engine->jump(1234567);

var_dump(bin2hex($engine->generate()));

?>
