    m = Module.new
    m::N = Module.new
    m::N::Back = m

    m.set_temporary_name "m"
    m::N.name.should == "m::N"
    m::N::Back.name.should == "m"
