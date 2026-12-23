<?php

assert_options(ASSERT_CALLBACK, function($file, $line, $unused, $message) {
    var_dump($message);
});

$x = 'x';
assert(false, 'Dynamic message: ' . $x);

?>
