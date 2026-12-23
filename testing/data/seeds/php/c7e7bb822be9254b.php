<?php

$strictlyAlphaNumeric = [
    "Az",
    "aZ",
    "A9",
    "a9",
    // Carrying values until the beginning of the string
    "Zz",
    "zZ",
    "9z",
    "9Z",
    // string interpretable as a number in scientific notation
    "5e6",
    // Interned strings
    "d",
    "D",
    "4",
];

foreach ($strictlyAlphaNumeric as $s) {
    var_dump(str_increment($s));
    var_dump($s);
}

?>
