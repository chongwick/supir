<?php
echo "*** Testing idate() : usage variation ***\n";

// Initialise function arguments not being substituted (if any)
date_default_timezone_set("Asia/Calcutta");

//array of values to iterate over
$inputs = array(

      'Internet Time' => 'B',
      '12 hour format' => 'h',
      '24 hour format' => 'H',
      'Minutes' => 'i',
      'DST Activated' => 'I',
      'Seconds' => 's',
      'Seconds since Unix Epoch' => 'U',
      'Time zone offset' => 'Z'
);

// loop through each element of the array for timestamp
foreach($inputs as $key =>$value) {
      echo "\n--$key--\n";
      var_dump( idate($value) );
};
?>
