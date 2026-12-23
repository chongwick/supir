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

ob_start('handle_echo');
ob_start('handle_var_dump');
ob_start('handle_var_export');
ob_start('handle_phpcredits');

echo "Testing...";

ob_end_flush();
ob_end_flush();
ob_end_flush();
ob_end_flush();

echo "\n\nLog:\n";
echo implode("\n", $log);
?>
