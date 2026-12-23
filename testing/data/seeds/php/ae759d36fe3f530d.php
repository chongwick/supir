<?php
var_dump(mb_http_output());
var_dump("\xff");
ob_end_flush();

ob_start('mb_output_handler');
mb_http_output("UTF-8");
var_dump("\xff");
ob_end_flush();

ob_start('mb_output_handler');
mb_http_output("pass");
var_dump("\xff");
?>
