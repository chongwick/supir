<?php
echo xyz();

function x () : string {
    return 'x';
}

function xyz() : string {
    return x().'yz';
}

?>
