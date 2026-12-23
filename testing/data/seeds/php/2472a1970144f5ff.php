<?php

use Random\Engine\Xoshiro256StarStar;

echo serialize(new Xoshiro256StarStar(1234));

?>
