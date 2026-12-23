<?php
ini_set('mbstring.http_output_conv_mimetypes', getenv('MIME_A'));
mb_get_info('http_output_conv_mimetypes');
$filler = getenv('FILLER');
echo "ini_get(): ";
var_dump(ini_get('mbstring.http_output_conv_mimetypes'));
?>
