<?php
try {
    \constant("\NonExistantClass::non_existant_constant");
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
