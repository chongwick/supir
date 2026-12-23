<?php
// 2 MB == memory_limit / 4
mb_strtoupper(str_repeat("\u{0390}", 1024 * 1024), "UTF-8");
echo "not reached\n";
?>
