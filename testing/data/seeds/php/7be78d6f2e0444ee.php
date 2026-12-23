<?php
/*
 *  check values of URL related constants
 */
foreach(get_defined_constants() as $constantName => $constantValue) {
    if (strpos($constantName, 'PHP_URL')===0) {
        echo "$constantName: $constantValue \n";
    }
}

echo "Done";
?>
