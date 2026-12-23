<?php

try {
    $array = new SplFixedArray( array("string", 1) );
} catch (TypeError $iae) {
    echo $iae::class, ': ', $iae->getMessage(), PHP_EOL;
}

?>
