<?php

define("MAX_64Bit", 9223372036854775807);
define("MAX_32Bit", 2147483647);
define("MIN_64Bit", -9223372036854775807 - 1);
define("MIN_32Bit", -2147483647 - 1);

$numbers = array(
    MAX_64Bit, MIN_64Bit, MAX_32Bit, MIN_32Bit, MAX_64Bit - MAX_32Bit, MIN_64Bit - MIN_32Bit,
    MAX_32Bit + 1, MIN_32Bit - 1, MAX_32Bit * 2, (MAX_32Bit * 2) + 1, (MAX_32Bit * 2) - 1,
    MAX_64Bit - 1, MAX_64Bit + 1, MIN_64Bit + 1, MIN_64Bit - 1,
    // floats rounded as int
    MAX_64Bit - 1024.0, MIN_64Bit + 1024.0
);

$precisions = array(
    5,
    0,
    -1,
    -5,
    -10,
    -11,
    -17,
    -19,
    -20,
);

foreach ($numbers as $number) {
    echo "--- testing: ";
    var_dump($number);
    foreach ($precisions as $precision) {
        echo "... with precision " . $precision . ": ";
        var_dump(number_format($number, $precision));
    }
}

?>
