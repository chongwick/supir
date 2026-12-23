<?php
echo "*** Testing ob_get_flush() : error conditions ***\n";

// No ob_start() executed
var_dump( ob_get_flush() );

?>
