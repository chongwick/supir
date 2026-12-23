    mod = Module.new
    mod.const_set :Foo, true
    mod.const_set :Bar, true

    mod.send :private_constant, :Foo, :Bar

    -> {mod::Foo}.should.raise(NameError)
    -> {mod::Bar}.should.raise(NameError)
