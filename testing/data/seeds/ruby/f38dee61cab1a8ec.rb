      m = Module.new
      m::N = Module.new
      m::N.name.should =~ /\A#<Module:0x\h+>::N\z/

      m.set_temporary_name "m"
      m::N.name.should == "m::N"

      m.set_temporary_name nil
      m::N.name.should == nil
