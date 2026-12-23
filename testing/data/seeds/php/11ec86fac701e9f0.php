<?php

$log = [];

function handle_echo($string) {
    global $log;
    $log[] = __FUNCTION__ . ": <<<" . $string . ">>>";
    echo __FUNCTION__;
    return "echo\n";
}

function handle_var_dump($string) {
    global $log;
    $log[] = __FUNCTION__ . ": <<<" . $string . ">>>";
    var_dump(__FUNCTION__);
    return "var_dump\n";
}

function handle_var_export($string) {
    global $log;
    $log[] = __FUNCTION__ . ": <<<" . $string . ">>>";
    var_export(__FUNCTION__);
    return "var_export\n";
}

function handle_phpcredits($string) {
    global $log;
    $log[] = __FUNCTION__ . ": <<<" . $string . ">>>";
    phpcredits();
    return "phpcredits\n";
}

$cases = [
    'handle_echo',
    'handle_var_dump',
    'handle_var_export',
    'handle_phpcredits',
];
foreach ($cases as $case) {
    $log = [];
    echo "\n\nTesting: $case";
    ob_start($case);
    echo "Inside of $case\n";
    ob_end_flush();
    echo "\nEnd of $case, log was:\n";
    echo implode("\n", $log);
}

?>
