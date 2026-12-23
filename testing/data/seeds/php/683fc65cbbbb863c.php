<?php
$input = [10, STDERR /* Should get casted to 3 as an integer */];

echo "array_sum() version:\n";
var_dump(array_sum($input));

echo "array_reduce() version:\n";
try {
    var_dump(array_reduce($input, fn($carry, $value) => $carry + $value, 0));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
