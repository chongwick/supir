<?php
$pass = 'secret';

$salt = '$2y$07$usesomesillystringforsalt$';
var_dump(crypt($pass, $salt));

$salt = '$2y$07$usesomesillystringforsaltzzzzzzzzzzzzz$';
var_dump(crypt($pass, $salt));

$salt = '$2y$07$usesomesillystringforx';
var_dump(crypt($pass, $salt));

?>
==OK==
