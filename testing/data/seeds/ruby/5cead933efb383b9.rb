    obj = Object.new
    def obj.foo; end
    obj.singleton_method(:foo).should.instance_of?(Method)
