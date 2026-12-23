<?php
/* Test strrpos() function by passing empty heredoc string for haystack
 *  and with various needles & offsets
*/

echo "*** Testing strrpos() function: with heredoc strings ***\n";
echo "-- With empty heredoc string --\n";
$empty_string = <<<EOD
EOD;
var_dump( strrpos($empty_string, "") );
try {
    strrpos($empty_string, "", 1);
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}
var_dump( strrpos($empty_string, FALSE) );

echo "*** Done ***";
?>
