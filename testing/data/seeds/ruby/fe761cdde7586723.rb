    c = Class.new do
      attr_accessor :foo
    end
    obj = c.new
    obj.foo = 1
    obj.foo.should == 1

    obj.freeze
    -> { obj.foo = 42 }.should.raise(FrozenError)
    obj.foo.should == 1
