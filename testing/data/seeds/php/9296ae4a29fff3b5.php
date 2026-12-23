<?php

foreach (["C>name", "@>name", "n<name", "V>name"] as $fmt) {
    try {
        unpack($fmt, "\x01\x02\x03\x04\x05\x06\x07\x08");
        echo "FAIL: Expected ValueError for unpack('$fmt', ...)\n";
    } catch (ValueError $e) {
        echo "unpack('$fmt'): " . $e->getMessage() . "\n";
    }
}

?>
