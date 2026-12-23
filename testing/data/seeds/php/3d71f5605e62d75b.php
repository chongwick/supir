<?php
// 2 MB == memory_limit / 4
mb_convert_encoding(str_repeat("a", 2 * 1024 * 1024), "UTF-32", "ISO-8859-1");
echo "not reached\n";
?>
