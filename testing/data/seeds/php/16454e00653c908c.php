<?php
mb_str_split(str_repeat("a", 2 * 1024 * 1024)); // 2 MB == memory_limit / 4
echo "not reached\n";
?>
