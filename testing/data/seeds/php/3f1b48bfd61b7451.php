<?php
var_dump(
    // Get the current default response code
    http_response_code(),
    // Set a response code
    http_response_code(201),
    // Get the new response code
    http_response_code()
);
echo "Now we've sent the headers\n";
var_dump(
    // This should fail
    http_response_code(500)
);
?>
