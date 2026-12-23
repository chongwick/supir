<?php

error_reporting(E_WARNING);

@(new Fiber(function () {
	var_dump(E_ALL);
	var_dump(E_WARNING);
    var_dump(error_reporting());
}))->start();

?>
