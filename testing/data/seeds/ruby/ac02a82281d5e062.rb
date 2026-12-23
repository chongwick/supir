    m = Module.new
    m::N = Module.new
    m::N.name.should =~ /\A#<Module:0x\h+>::N\z/
    m::N.set_temporary_name(nil)

    m::M = m::N
    m::M.name.should =~ /\A#<Module:0x\h+>::M\z/m
