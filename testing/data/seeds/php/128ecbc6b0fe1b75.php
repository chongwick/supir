<?php
function test() {
    try {
        throw new Exception(1);
    } finally {
        try {
            try {
                try {
                } finally {
                    return 42;
                }
            } finally {
                throw new Exception(3);
            }
        } catch (Exception $e) {}
    }
}

try {
    var_dump(test());
} catch (Throwable $e) {
    do {
        echo $e::class, ': ', $e->getMessage(), "\n";
        $e = $e->getPrevious();
    } while ($e);
}
?>
