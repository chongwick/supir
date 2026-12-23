<?php
$s = mb_convert_encoding("\u{4FF1}か", 'ISO-2022-JP-2004', 'UTF-8');
echo bin2hex($s), "\n";
echo bin2hex(mb_strcut($s, 0, strlen($s), 'ISO-2022-JP-2004')), "\n";
?>
