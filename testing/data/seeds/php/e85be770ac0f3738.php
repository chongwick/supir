<?php
try {
    $assert = 'assert';
    $assert(false);
} catch (AssertionError $assertionError) {
    echo 'Done' . PHP_EOL;
}
?>
