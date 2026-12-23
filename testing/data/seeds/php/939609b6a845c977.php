<?php
function func($blogname, $user = '' ) {
    if (! is_object( $user ) || ( is_object($user) && ( $user->login != $blogname )) ) {
        test();
    }

    $result = array('user' => $user);

    return true;
}
?>
okey
