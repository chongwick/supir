<?php
final class Lock
{
    private static function clearOrphanedLocks()
    {
        $lockList = [];

        $serverMonitors = array();
        $listCount = count($lockList);
        if ( is_array($lockList) && $listCount > 0 ) {
            $v = explode(':', $value);
            if (!$serverMonitors[$v[0]]['m']) {
                $serverMonitors[$v[0]]['m'] = new ServerMonitor($v[0]);
            }

        }

    }

}
?>
okey
