<?php

try {
    DatePeriod::__set_state(
        [
            "start" => new DateTime,
        ]
    );
} catch (\Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
