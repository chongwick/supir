<?php
// 2 MB == memory_limit / 4
mb_str_split(str_repeat("a", 2 * 1024 * 1024), 1, "ASCII");
echo "not reached\n";
?>
