    m = Module.new
    m.name.should == nil

    m.set_temporary_name("fake_name")
    m.name.should == "fake_name"

    m.set_temporary_name(nil)
    m.name.should == nil
