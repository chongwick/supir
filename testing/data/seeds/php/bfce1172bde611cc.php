<?php

$input_data = str_repeat('A', 8189)."X=\r";
$filter_url = "php://filter/convert.quoted-printable-decode/resource=data:," . urlencode($input_data);
var_dump(file_get_contents($filter_url));

?>
