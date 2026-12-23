<?php

class Base {
    protected const C = 'C';
}

class Child extends Base {
    #[\Override]
    protected const C = 'Changed';
}

echo "Done";

?>
