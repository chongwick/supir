    outer = Module.new
    m = Module.new
    m.set_temporary_name "m"
    m.name.should == "m"
    outer::M = m
    m.name.should == "m"
    m.inspect.should == "m"
