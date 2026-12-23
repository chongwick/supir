    "hello".tr_s('e-e', 'x').should == "hxllo"
    "123456789".tr_s("2-23","xy").should == "1xy456789"
    "hello ^-^".tr_s("e-", "a-a_").should == "hallo ^_^"
    "hello ^-^".tr_s("---o", "_a").should == "hella ^_^"
