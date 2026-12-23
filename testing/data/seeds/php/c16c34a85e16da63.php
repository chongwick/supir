<?php
echo "*** Testing array_combine() : error conditions specific to array_combine() ***\n";

// Testing array_combine by passing empty arrays to $keys and $values arguments
echo "\n-- Testing array_combine() function with empty arrays --\n";
var_dump( array_combine(array(), array()) );

// Testing array_combine by passing empty array to $keys
echo "\n-- Testing array_combine() function with empty array for \$keys argument --\n";
try {
    var_dump( array_combine(array(), array(1, 2)) );
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

// Testing array_combine by passing empty array to $values
echo "-- Testing array_combine() function with empty array for \$values argument --\n";
try {
    var_dump( array_combine(array(1, 2), array()) );
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

// Testing array_combine with arrays having unequal number of elements
echo "-- Testing array_combine() function by passing array with unequal number of elements --\n";
try {
    var_dump( array_combine(array(1, 2), array(1, 2, 3)) );
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
