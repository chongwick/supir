    /fooA++bar/.match("fooAAAbar").to_a.should == ["fooAAAbar"]

    /fooA++Abar/.match("fooAAAbar").should == nil
    /fooA?+Abar/.match("fooAAAbar").should == nil
    /fooA*+Abar/.match("fooAAAbar").should == nil
