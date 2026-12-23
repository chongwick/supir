    upper_a_tilde = "\xC3".b.to_sym

    # -- UTF-8 --
    lower_a_tilde = :"ã"

    upper_a_tilde.casecmp?(lower_a_tilde).should == nil
    lower_a_tilde.casecmp?(upper_a_tilde).should == nil
