<?php

var_dump(sprintf('%.3G', 370500.0));
var_dump(sprintf('%.9g', -81320560005.0));
var_dump((string) 183037915746105.0);
var_dump(var_export(81320560005.0, true));
var_dump(json_encode(81320560005.0));
var_dump(serialize(81320560005.0));

?>
