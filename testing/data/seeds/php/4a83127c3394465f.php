<?php
$onedrive_dirs = array_unique([getenv('OneDrive'), getenv('OneDriveCommercial')]);
foreach ($onedrive_dirs as $dir) {
    if ($dir && scandir($dir) === FALSE) {
        echo "can't scan $dir\n";
    }
}
?>
