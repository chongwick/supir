<?php

foreach ([-NAN, NAN, INF, -INF] as $offset) {
	var_dump(date_sunrise(time(), SUNFUNCS_RET_STRING, 38.4, -9, 90, $offset));
}
?>
