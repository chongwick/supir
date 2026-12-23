<?php
$value = str_repeat("a", 2 * 1024 * 1024); // 2 MB == memory_limit / 4
mb_convert_variables("UTF-32", "ISO-8859-1", $value);
echo "not reached\n";
?>
