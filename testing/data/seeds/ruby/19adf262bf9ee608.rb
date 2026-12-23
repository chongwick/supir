    m = Module.new
    m::N = Module.new

    m.set_temporary_name "a"
    m::N.name.should == "a::N"

    m.set_temporary_name "b"
    m::N.name.should == "b::N"
