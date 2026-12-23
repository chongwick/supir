    cls = Class.new
    cls.const_set :Foo, true

    cls.send :private_constant, :Foo
    cls.send :public_constant, "Foo"

    cls::Foo.should == true
