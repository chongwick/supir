begin
    -> {
      ParentClass = Class.new { define_method(:foo) { :bar } }
      ChildClass = Class.new(ParentClass) { define_method(:foo) { :baz } }
      ParentClass.send :define_method, :foo, ChildClass.instance_method(:foo)
    }.should.raise(TypeError, /bind argument must be a subclass of ChildClass/)
  ensure
    Object.send(:remove_const, :ParentClass)
    Object.send(:remove_const, :ChildClass)
end
