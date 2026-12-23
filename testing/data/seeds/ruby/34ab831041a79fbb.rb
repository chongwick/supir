    "hello".tr('e-e', 'x').should == "hxllo"
    "123456789".tr("2-23","xy").should == "1xy456789"
    "hello ^-^".tr("e-", "a-a_").should == "hallo ^_^"
    "hello ^-^".tr("---o", "_a").should == "hella ^_^"
