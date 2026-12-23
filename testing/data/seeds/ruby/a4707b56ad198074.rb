    "hello".tr("", "a").should == "hello"
    "hello".tr("a", "").should == "hello"
    "hello".tr("", "").should == "hello"
