<?php

$formats = ['q<', 'q>', 'Q<', 'Q>'];
foreach ($formats as $fmt) {
    try {
        pack($fmt, 0);
        echo "FAIL: Expected ValueError for pack('$fmt', 0)\n";
    } catch (ValueError $e) {
        echo "pack('$fmt'): " . $e->getMessage() . "\n";
    }
}

foreach ($formats as $fmt) {
    try {
        unpack($fmt, "\x00\x00\x00\x00\x00\x00\x00\x00");
        echo "FAIL: Expected ValueError for unpack('$fmt', ...)\n";
    } catch (ValueError $e) {
        echo "unpack('$fmt'): " . $e->getMessage() . "\n";
    }
}
?>
