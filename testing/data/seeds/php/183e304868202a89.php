<?php

$start = DateTime::createFromFormat('Y-m-d H:i:s', '2022-01-01 00:00:00');
$end = DateTime::createFromFormat('Y-m-d H:i:s', '2022-01-04 00:00:00');
$interval = DateInterval::createFromDateString('1 day');
$period = new DatePeriod($start, $interval, $end);
$iterator = $period->getIterator();

foreach ($iterator as $item) {
    echo $item->format('Y-m-d') . "\n";
}

echo "---------STEP 2\n";

foreach ($iterator as $item) {
    $iterator->valid();
    echo $item->format('Y-m-d') . "\n";
}

$period = new DatePeriod($start, $interval, $end, DatePeriod::EXCLUDE_START_DATE);
$iterator = $period->getIterator();

echo "---------STEP 3\n";

foreach ($iterator as $item) {
    echo $item->format('Y-m-d') . "\n";
}

echo "---------STEP 4\n";

foreach ($iterator as $item) {
    $iterator->valid();
    echo $item->format('Y-m-d') . "\n";
}
?>
