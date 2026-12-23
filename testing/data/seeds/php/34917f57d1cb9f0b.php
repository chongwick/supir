<?php
// 2 MB == memory_limit / 4
mb_encode_mimeheader(str_repeat("\xFF", 2 * 1024 * 1024), "ISO-8859-1", "Q");
echo "not reached\n";
?>
