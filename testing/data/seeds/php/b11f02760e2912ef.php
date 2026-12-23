<?php
/* Passing object in place of an 'input' argument to test object functionality
 */
echo "*** Testing array_walk_recursive() : object functionality ***\n";

function callback($value, $key, $user_data)
{
  var_dump($key);
  var_dump($value);
  var_dump($user_data);
  echo "\n";
}

class MyClass
{
  private $pri_value;
  public $pub_value;
  protected $pro_value;
  public function __construct($setVal)
  {
    $this->pri_value = $setVal;
    $this->pub_value = $setVal;
    $this->pro_value = $setVal;
  }
};

// object for 'input' argument
$input = new MyClass(10);

var_dump( array_walk_recursive($input, "callback", 1));

echo "Done"
?>
