<?php
$arr=array();
$arr[0]['A']=0;
try {
    stream_context_get_default($arr);
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}
?>
