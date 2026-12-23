<?php
ob_start();
$status = ob_get_status();
ob_end_clean();
var_dump($status);

ob_start();
$status = ob_get_status(false);
ob_end_clean();
var_dump($status);

ob_start();
$status = ob_get_status(true);
ob_end_clean();
var_dump($status);
?>
