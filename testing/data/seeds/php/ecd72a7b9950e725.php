<?php

var_dump(mt_rand(3,8));
try {
    var_dump(mt_rand(8,3));
} catch (ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

echo "Done.\n";
?>
