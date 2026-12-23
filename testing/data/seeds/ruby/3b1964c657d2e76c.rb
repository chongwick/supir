    outer = Module.new
    m = Module.new
    outer::M = m
    m::N = Module.new

    m.set_temporary_name "m"
    m::N.name.should == "m::N"
