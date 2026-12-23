<?php
try {
    $e = enum_exists('UnitEnum') ? UnitEnum::cases() : [];
} catch (\Throwable $_e) {}
echo "ok\n";
?>
