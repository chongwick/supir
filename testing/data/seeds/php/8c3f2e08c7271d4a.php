<?php

spl_autoload_register(function ($class) {});
spl_autoload_register();
var_dump(spl_autoload_functions());

?>
