<?php

echo "*** Testing stristr() function: with unexpected inputs for 'needle' argument ***\n";

//defining a class
class sample  {
  public function __toString() {
    return "sample object";
  }
}

// array with different values for $input
$inputs =  array (

          // integer values
/*1*/	  0,
          1,
          -2,
          -PHP_INT_MAX,

          // float values
/*5*/	  10.5,
          -20.5,
          10.1234567e10,

          // boolean values
/*8*/	  true,
          false,

          // objects
/*10*/	  new sample(),
);

//defining '$pad_length' argument
$pad_length = "20";

// loop through with each element of the $inputs array to test stristr() function
$count = 1;
foreach($inputs as $input) {
  echo "-- Iteration $count --\n";
  var_dump( stristr("Hello World", $input) );
  $count ++;
}

?>
