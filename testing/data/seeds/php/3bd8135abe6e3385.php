<?php
/* Test strtr() function: with unexpected inputs for 'from'
 *  and expected type for 'str' & 'to' arguments
*/

echo "*** Testing strtr() function: with unexpected inputs for 'from' ***\n";

//defining a class
class sample  {
  public function __toString() {
    return "sample object";
  }
}

//defining 'str' argument
$str = "012atm";

// array of values for 'from'
$from_arr =  array (

          // integer values
/*1*/	  0,
          1,
          -2,

          // float values
/*4*/	  10.5,
          -20.5,
          10.1234567e10,

          // boolean values
/*7*/	  true,
          false,
          TRUE,
          FALSE,

          // null values
/*14*/	  NULL,
          null,

          // objects
/*13*/	  new sample(),
);

//defining 'to' argument
$to = "atm012";

// loop through with each element of the $from array to test strtr() function
$count = 1;
for($index = 0; $index < count($from_arr); $index++) {
  echo "-- Iteration $count --\n";
  $from = $from_arr[$index];
  var_dump(strtr($str, $from, $to));
  $count++;
}

?>
