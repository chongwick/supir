<?php
$ctx = stream_context_get_default();
try {
    stream_context_set_params($ctx, array("options" => 1));
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}
?>
