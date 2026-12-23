    mod = Module.new
    mod.const_set :Foo, true
    mod.send :private_constant, :Foo
    def mod.const_missing(name)
      name == :Foo ? name : super
    end

    mod::Foo.should == :Foo
