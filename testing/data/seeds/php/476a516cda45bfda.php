<?php

$payload = 'O:23:"RecursiveFilterIterator":0:{}';
try {
    var_dump(unserialize($payload));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
