<?php
$countryCode = array("??");
$countryCodeTest = array("AU", "CA", "ET", "AF", "US", "KZ", "AM");

foreach (DateTimeZone::listAbbreviations() as $value) {
    if (NULL != $value[0]['timezone_id']) {
        $timeZone = new DateTimeZone($value[0]['timezone_id']);
        $timeZoneArray = $timeZone->getLocation();
        if (false === $timeZoneArray) {
            continue;
        }

        if (!in_array($timeZoneArray['country_code'], $countryCode) && NULL != $timeZoneArray['country_code']) {
            array_push($countryCode, $timeZoneArray['country_code']);

            if(in_array($timeZoneArray['country_code'], $countryCodeTest)){
                print_r($timeZoneArray);
            }
        }
    }
}
?>
