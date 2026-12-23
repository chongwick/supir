<?php
$timezone = "Europe/Zurich\0Foo";
try {
    var_dump(timezone_open($timezone));
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    var_dump(new DateTimeZone($timezone));
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
