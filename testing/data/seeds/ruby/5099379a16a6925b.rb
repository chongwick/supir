    :abcdef.casecmp?(:abcde).should == false
    :aBcDeF.casecmp?(:abcdef).should == true
    :abcdef.casecmp?(:abcdefg).should == false
    :abcdef.casecmp?(:ABCDEF).should == true
