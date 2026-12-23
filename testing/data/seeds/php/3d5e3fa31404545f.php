<?php

define("MAX_INT32", 2147483647);
define("MIN_INT32", -2147483647 - 1);

$values = array(
    1.5151,
    15.151,
    151.51,
    1515.1,
    15151,
    -1.5151,
    -15.151,
    -151.51,
    -1515.1,
    -15151,
    999,
    -999,
    999.0,
    -999.0,
    999999,
    -999999,
    999999.0,
    -999999.0,
    MAX_INT32,
    MIN_INT32,
);

$decimals = array(0, 1, 2, 3, 4, 5, -1, -2, -3, -4, -5);

foreach ($values as $value) {
    echo 'testing ';
    var_dump($value);

    foreach ($decimals as $decimal) {
        echo '... with decimal places of ' . $decimal . ': ';
        var_dump(number_format($value, $decimal));
    }
}

?>
