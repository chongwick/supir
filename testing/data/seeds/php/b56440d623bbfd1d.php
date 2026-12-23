<?php

try {
    var_dump(new DatePeriod(NULL));
} catch (Exception $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
