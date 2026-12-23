<?php
ob_start();
phpinfo(INFO_CREDITS);
$info = ob_get_clean();

ob_start();
phpcredits();
$credits = ob_get_clean();

var_dump(strpos($info, $credits) !== false);
?>
