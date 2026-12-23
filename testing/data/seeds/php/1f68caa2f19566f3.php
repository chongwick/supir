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

$cases = [
    'first_handler',
    'second_handler',
    'third_handler',
];
foreach ($cases as $case) {
    $log = [];
    echo "\n\nTesting: $case\n";
    ob_start($case);
    echo "Inside of $case\n";
    try {
        ob_end_flush();
    } catch (\ErrorException $e) {
        echo $e . "\n";
    }
    echo "\nEnd of $case, log was:\n";
    echo implode("\n", $log);
}

?>
