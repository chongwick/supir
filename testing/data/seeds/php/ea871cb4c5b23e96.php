<?php
// 2 MB == memory_limit / 4
mb_parse_str(str_repeat("a&", 1024 * 1024), $result);
echo "not reached\n";
?>
