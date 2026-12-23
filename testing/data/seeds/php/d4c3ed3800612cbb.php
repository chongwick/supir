<?php
try {
        function x() { throw new Exception("ERROR"); }
                x(x());
} catch(Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
