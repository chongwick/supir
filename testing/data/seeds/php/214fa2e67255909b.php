<?php
try {
    $msg = "Some error \x00 message";
    throw new Exception($msg);
} catch(Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
    var_dump($msg);
}
?>
