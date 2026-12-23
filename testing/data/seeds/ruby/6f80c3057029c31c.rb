    m = Module.new
    -> { m.set_temporary_name("") }.should.raise(ArgumentError, "empty class/module name")
