<?php

$log = [];

set_error_handler(function (int $errno, string $errstr, string $errfile, int $errline) {
    throw new \ErrorException($errstr, 0, $errno, $errfile, $errline);
});

function first_handler($string) {
    global $log;
    $log[] = __FUNCTION__ . ": <<<" . $string . ">>>";
    echo __FUNCTION__;
    return "FIRST\n";
}

function second_handler($string) {
    global $log;
    $log[] = __FUNCTION__ . ": <<<" . $string . ">>>";
    echo __FUNCTION__;
    return "SECOND\n";
}

function third_handler($string) {
    global $log;
    $log[] = __FUNCTION__ . ": <<<" . $string . ">>>";
    echo __FUNCTION__;
    return "THIRD\n";
}

ob_start('first_handler');
ob_start('second_handler');
ob_start('third_handler');

echo "In all of them\n\n";
try {
    ob_end_flush();
} catch (\ErrorException $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
echo "Ended third_handler\n\n";

try {
    ob_end_flush();
} catch (\ErrorException $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
echo "Ended second_handler\n\n";

try {
    ob_end_flush();
} catch (\ErrorException $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
echo "Ended first_handler handler\n\n";

echo "All handlers are over\n\n";
echo implode("\n", $log);

?>
