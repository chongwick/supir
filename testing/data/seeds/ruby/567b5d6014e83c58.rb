    m = Module.new
    module m::N; module O; end; end

    m::N::O.set_temporary_name("fake_name")
    m::N::O.name.should == "fake_name"
