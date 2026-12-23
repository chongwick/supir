    upper_a_tilde  = :"Ã"
    lower_a_tilde  = :"ã"
    upper_a_umlaut = :"Ä"
    lower_a_umlaut = :"ä"

    upper_a_tilde.casecmp?(lower_a_tilde).should == true
    upper_a_umlaut.casecmp?(lower_a_umlaut).should == true
    lower_a_tilde.casecmp?(upper_a_tilde).should == true
    lower_a_umlaut.casecmp?(upper_a_umlaut).should == true
