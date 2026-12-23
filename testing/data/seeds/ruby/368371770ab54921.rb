    upper_a_tilde  = "\xC3".b.to_sym
    upper_a_umlaut = "\xC4".b.to_sym
    lower_a_tilde  = "\xE3".b.to_sym
    lower_a_umlaut = "\xE4".b.to_sym

    upper_a_tilde.casecmp?(lower_a_tilde).should == false
    upper_a_umlaut.casecmp?(lower_a_umlaut).should == false
    lower_a_tilde.casecmp?(upper_a_tilde).should == false
    lower_a_umlaut.casecmp?(upper_a_umlaut).should == false
