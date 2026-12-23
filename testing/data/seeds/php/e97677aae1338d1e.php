<?php
// 2 MB == memory_limit / 4
mb_eregi_replace("a", "bbbbbbbbbb", str_repeat("a", 2 * 1024 * 1024));
echo "not reached\n";
?>
