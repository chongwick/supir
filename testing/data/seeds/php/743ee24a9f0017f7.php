<?php
try {
    date_sun_info(1, NAN, 1);
} catch (ValueError $ex) {
    echo $ex::class, ': ', $ex->getMessage(), "\n";
}
try {
    date_sun_info(1, -INF, 1);
} catch (ValueError $ex) {
    echo $ex::class, ': ', $ex->getMessage(), "\n";
}
try {
    date_sun_info(1, 1, NAN);
} catch (ValueError $ex) {
    echo $ex::class, ': ', $ex->getMessage(), "\n";
}
try {
    date_sun_info(1, 1, INF);
} catch (ValueError $ex) {
    echo $ex::class, ': ', $ex->getMessage(), "\n";
}
var_dump(date_sunset(1, SUNFUNCS_RET_STRING, NAN, 1));
var_dump(date_sunrise(1, SUNFUNCS_RET_STRING, 1, NAN));
?>
