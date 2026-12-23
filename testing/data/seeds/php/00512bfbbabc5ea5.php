<?php

spl_autoload_register(strlen(...));
var_dump(spl_autoload_functions());
var_dump(spl_autoload_unregister('strlen'));
var_dump(spl_autoload_functions());

?>
