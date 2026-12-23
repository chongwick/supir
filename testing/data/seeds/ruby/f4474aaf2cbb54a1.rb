    mod = Module.new
    mod.const_set :Foo, true
    mod.const_set :Bar, true

    mod.send :private_constant, :Foo
    mod.send :private_constant, :Bar

    mod.send :public_constant, :Foo, :Bar

    mod::Foo.should == true
    mod::Bar.should == true
