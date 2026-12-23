<?php

try {
    // Closures should be instantiatable using new
    $x = new Closure();
} catch (Throwable $e) {
    // Instantiating a closure is an error, not an exception, so we shouldn't see this
    echo $e::class, ': ', $e->getMessage(), "\n";
} catch (Throwable $e) {
    // This is the message that we should see for a caught error
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
