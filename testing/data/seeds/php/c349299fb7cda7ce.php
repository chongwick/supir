<?php
try {
    $array = new SplFixedArray(new SplFixedArray(3));
} catch (TypeError $iae) {
    echo $iae::class, ': ', $iae->getMessage(), PHP_EOL;
}

?>
