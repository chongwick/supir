    m = Module.new

    m.set_temporary_name("fake_name")
    m.name.should == "fake_name"

    m.set_temporary_name("fake_name_2")
    m.name.should == "fake_name_2"
