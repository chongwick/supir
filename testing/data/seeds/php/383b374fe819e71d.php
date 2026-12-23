<?php

$chunks = [];
$chunksize = 64;
for ($i = 1; $i < 128*1024; $i++) {
    if (isset($chunks[$i % $chunksize])) {
        $chunks[$i % $chunksize] .= ',"k'.$i.'":0';
    } else {
        $chunks[$i % $chunksize] = '"k'.$i.'":0';
    }
}
$json = '{' . implode(',', $chunks) . '}';
var_dump(json_decode($json, associative: true));

?>
