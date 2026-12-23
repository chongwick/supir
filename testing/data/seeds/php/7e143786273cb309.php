<?php
$encoded = str_repeat("=?UTF-8?B?w6nDqcOp?= ", (int) (5500 * 1024 / 21));
mb_decode_mimeheader($encoded);
echo "not reached\n";
?>
