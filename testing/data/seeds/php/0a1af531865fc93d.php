<?php
try {
    var_dump(timezone_identifiers_list(DateTimeZone::PER_COUNTRY));
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    var_dump(timezone_identifiers_list(DateTimeZone::PER_COUNTRY, 'A'));
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
