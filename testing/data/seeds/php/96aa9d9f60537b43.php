<?php
// UTF-7 has no length table, so mb_strcut() converts through a filter chain
// into a memory device sized for the input. UTF-7 re-encodes "_" as "+AF8-",
// so the device has to grow while the limit is already exhausted.
// 2 MB == memory_limit / 4
$string = str_repeat("_", 2 * 1024 * 1024);
mb_strcut($string, 0, strlen($string), "UTF-7");
echo "not reached\n";
?>
