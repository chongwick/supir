<?php
setlocale(LC_CTYPE, 'zh_CN.GBK', 'zh_CN.gbk');
var_dump(bin2hex(escapeshellarg("photo\x81")));
/* what RSHUTDOWN does after a script called setlocale() */
setlocale(LC_ALL, 'C');
setlocale(LC_CTYPE, 'C.UTF-8', 'C.utf8');
var_dump(escapeshellarg("hello"));
?>
