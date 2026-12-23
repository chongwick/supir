<?php
echo "*** Testing image_type_to_mime_type() : usage variations ***\n";

for($imagetype = 0; $imagetype <= 20; ++$imagetype) {
  echo "\n-- Iteration $imagetype --\n";
  var_dump(image_type_to_mime_type($imagetype));
}

echo "\n-- Iteration 999 --\n";
var_dump(image_type_to_mime_type(999));
?>
