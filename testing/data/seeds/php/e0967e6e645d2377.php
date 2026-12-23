<?php

$strictlyAlphaNumeric = [
    "Az",
    "aZ",
    "A9",
    "a9",
    // Carrying values until the beginning of the string (no underflow)
    "Za",
    "zA",
    "Z0",
    "z0",
    // Underflow, removing leading character
    "Aa",
    "aA",
    "A0",
    "a0",
    "10",
    "1A",
    "1a",
    "10a",
    // string interpretable as a number in scientific notation
    "5e6",
    // Interned strings
    "d",
    "D",
    "4",
    "1",
];

foreach ($strictlyAlphaNumeric as $s) {
    var_dump(str_decrement($s));
    var_dump($s);
}

?>
