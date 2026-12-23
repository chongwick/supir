<?php
echo 'output' . PHP_EOL;
var_dump(@setrawcookie('cookie_name', rawurlencode('cookie_content')));
?>
