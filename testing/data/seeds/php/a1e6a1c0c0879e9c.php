<?php
$s = str_repeat("a", mt_rand(3, 3));
mb_encode_mimeheader($s);
mb_http_output("UTF-8");
mb_output_handler($s, 0);
mb_http_output("pass");
mb_output_handler($s, 0);
echo "input after calls: ";
var_dump($s);
echo "mb_encode_mimeheader() returns input: ";
var_dump(mb_encode_mimeheader($s) === $s);
echo "mb_output_handler() returns input: ";
var_dump(mb_output_handler($s, 0) === $s);
?>
