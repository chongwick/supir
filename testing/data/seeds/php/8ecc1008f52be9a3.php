<?php
setlocale(LC_CTYPE, 'C.UTF-8', 'C.utf8');

var_dump(bin2hex(escapeshellarg("file\xE3\x81")));
/* leaves \xC3 pending, which must not affect the following calls */
var_dump(escapeshellarg("file\xC3"));
var_dump(escapeshellarg("/etc/passwd"));
var_dump(escapeshellcmd("ls -la; rm -rf /"));
var_dump(bin2hex(escapeshellarg("\xA9 x")));
?>
