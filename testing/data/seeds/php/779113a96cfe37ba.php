<?php
ini_set('mbstring.http_output_conv_mimetypes', getenv('MIME_A'));
echo "mb_get_info('http_output_conv_mimetypes'): ";
var_dump(mb_get_info('http_output_conv_mimetypes'));
$filler1 = getenv('FILLER');
echo "ini_get(): ";
var_dump(ini_get('mbstring.http_output_conv_mimetypes'));

ini_set('mbstring.http_output_conv_mimetypes', getenv('MIME_B'));
echo "mb_get_info()['http_output_conv_mimetypes']: ";
var_dump(mb_get_info()['http_output_conv_mimetypes']);
$filler2 = getenv('FILLER');
echo "ini_get(): ";
var_dump(ini_get('mbstring.http_output_conv_mimetypes'));
?>
