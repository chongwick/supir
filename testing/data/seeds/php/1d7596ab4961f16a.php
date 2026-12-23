<?php

$log = [];

function handler($string) {
    global $log;
    $log[] = __FUNCTION__ . ": <<<" . $string . ">>>";
    if ($string === "DO ECHO\n") {
        echo __FUNCTION__;
    }
    return $string;
}

ob_start('handler');
echo "DO ECHO\n";
ob_flush();
echo "NO ECHO\n";
ob_flush();
echo "DO ECHO\n";
ob_flush();
echo "LAST ONE\n";
ob_end_flush();

echo "\n\nLog:\n";
echo implode("\n", $log);

?>
