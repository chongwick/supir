<?php
try {
    $convmap = array(0xFF, 0x2FFFF, 0); // 3 elements
    echo mb_decode_numericentity('str', $convmap, "UTF-8") . "\n";
} catch (ValueError $ex) {
    echo $ex::class, ': ', $ex->getMessage(), "\n";
}
try {
    $convmap = array(0xFF, "not an int", 0, 0); // 3 elements
    echo mb_decode_numericentity('str', $convmap, "UTF-8") . "\n";
} catch (ValueError $ex) {
    echo $ex::class, ': ', $ex->getMessage(), "\n";
}

?>
