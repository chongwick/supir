<?php

function test() {
    var_dump(pow(0, -0));
    var_dump(pow(0.0, -0));
    var_dump(pow(0, -0.0));
    var_dump(pow(0.0, -0.0));
    var_dump(pow(0, -0.01));
    var_dump(pow(0.0, -0.01));
    var_dump(pow(0, -1));
    var_dump(pow(0.0, -1));
    var_dump(pow(0, -1.1));
    var_dump(pow(0.0, -1.1));

    var_dump(0 ** -0);
    var_dump(0.0 ** -0);
    var_dump(0 ** -0.0);
    var_dump(0.0 ** -0.0);
    var_dump(0 ** -0.01);
    var_dump(0.0 ** -0.01);
    var_dump(0 ** -1);
    var_dump(0.0 ** -1);
    var_dump(0 ** -1.1);
    var_dump(0.0 ** -1.1);
}

test();
test();

?>
