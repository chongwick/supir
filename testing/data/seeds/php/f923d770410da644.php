<?php
$limitPerRun = 10;
foreach ($foo as $bar) {
    $count = 0;
    foreach ($runs as $run) {
        ++$count;
        if ($count >= $limitPerRun) {
            break;
        }
    }
    foo($limitPerRun);
}
?>
