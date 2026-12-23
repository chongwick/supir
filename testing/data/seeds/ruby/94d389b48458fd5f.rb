    ("%p" % 10).should == "10"
    ("%1$p" % [10, 5]).should == "10"
    ("%-22p" % 10).should == "10                    "
    ("%*p" % [10, 10]).should == "        10"
    ("%p" % {capture: 1}).should == {capture: 1}.inspect
    ("%p" % "str").should == "\"str\""
