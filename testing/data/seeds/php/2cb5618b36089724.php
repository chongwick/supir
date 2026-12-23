<?php
try {
    file_get_contents("http://checkip.dyndns.com",null,null,0,-1);
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}
?>
