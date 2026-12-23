<?php

echo "\n*** Testing error conditions ***\n";
$str = 'abcdefghik';

/* offset before start */
try {
    substr_count($str, "t", -20);
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

/* offset > size of the string */
try {
    substr_count($str, "t", 25);
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

/* Using offset and length to go beyond the size of the string:
   Exception is expected, as length+offset > length of string */
try {
    substr_count($str, "i", 5, 7);
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

/* length too small */
try {
    substr_count($str, "t", 2, -20);
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

echo "Done\n";

?>
