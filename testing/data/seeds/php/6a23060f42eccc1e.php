<?php
try {
    $array = new SplFixedArray( "string" );
} catch (TypeError $iae) {
    echo $iae::class, ': ', $iae->getMessage(), PHP_EOL;
}


?>
