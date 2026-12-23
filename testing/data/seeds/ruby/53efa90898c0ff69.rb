    m = Module.new
    module m::N; end
    m::N.name.should =~ /\A#<Module:0x\h+>::N\z/

    m::N.set_temporary_name("fake_name")
    m::N.name.should == "fake_name"

    m::N.set_temporary_name(nil)
    m::N.name.should == nil
