<?php
// 2 MB == memory_limit / 4
mb_convert_case(str_repeat("\u{0390}", 1024 * 1024), MB_CASE_UPPER, "UTF-8");
echo "not reached\n";
?>
