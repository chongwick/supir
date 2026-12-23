<?php
echo error_reporting(), "\n";
(new Fiber(function () {
    echo error_reporting(), "\n";
    echo $undefined;
    echo "after\n";
}))->start();
?>
