    "hello".tr_s("", "a").should == "hello"
    "hello".tr_s("a", "").should == "hello"
    "hello".tr_s("", "").should == "hello"
