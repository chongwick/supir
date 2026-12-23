    upper_a_tilde  = "\xC3".b.to_sym
    upper_a_umlaut = "\xC4".b.to_sym
    lower_a_tilde  = "\xE3".b.to_sym
    lower_a_umlaut = "\xE4".b.to_sym

    lower_a_tilde.casecmp?(lower_a_umlaut).should_not == true
    lower_a_umlaut.casecmp?(lower_a_tilde).should_not == true
    upper_a_tilde.casecmp?(upper_a_umlaut).should_not == true
    upper_a_umlaut.casecmp?(upper_a_tilde).should_not == true

    # -- UTF-8 --
    upper_a_tilde  = :"Ã"
    lower_a_tilde  = :"ã"
    upper_a_umlaut = :"Ä"
    lower_a_umlaut = :"ä"

    lower_a_tilde.casecmp?(lower_a_umlaut).should_not == true
    lower_a_umlaut.casecmp?(lower_a_tilde).should_not == true
    upper_a_tilde.casecmp?(upper_a_umlaut).should_not == true
    upper_a_umlaut.casecmp?(upper_a_tilde).should_not == true
