<?php

try {
    mb_ereg_search_init("","","");
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

mb_split("","");

try {
    mb_ereg_search_regs();
} catch (\Error $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
