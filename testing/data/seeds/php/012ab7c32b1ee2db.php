<?php
try  {
        $a = "1";
        [1, (y().$a.$a) . ($a.$a)];
} catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
