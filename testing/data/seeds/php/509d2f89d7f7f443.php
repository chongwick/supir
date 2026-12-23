<?php
// 0/0 NAN value
$f1 = fdiv(0, 0);
var_dump($f1);
// INF/INF NAN value
$f2 = fdiv(10.0**400, 9.0**400);
var_dump($f2);
// -INF + +INF NAN value
$f3 = (-10.0**400) + (9.0**400);
var_dump($f3);

$fs = [$f1, $f2, $f3, 5.5];

function safe_to_string(int|float $number): string {
    if (is_nan($number)) {
        return 'NAN';
    }
    return $number;
}

foreach ($fs as $s) {
    foreach ($fs as $e) {
        echo 'range(', safe_to_string($s), ', ', safe_to_string($e), ");\n";
        try {
            var_dump( range($s, $e) );
        } catch (Throwable $e) {
            echo $e::class, ': ', $e->getMessage(), "\n";
        }
    }
}

?>
