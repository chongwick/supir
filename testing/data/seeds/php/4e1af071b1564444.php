<?php
declare(strict_types=1);

function foo(): mixed
{
}

try {
    foo();
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

?>
