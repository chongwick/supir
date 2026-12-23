<?php

class Base {
    private const C = 'C';
}

class Child extends Base {
    #[\Override]
    private const C = 'Changed';
}

echo "Done";

?>
