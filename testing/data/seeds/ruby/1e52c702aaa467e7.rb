begin
    class DefSpecNested
      TARGET = Object.new
      def TARGET.defs_method
        def inherited_method;self;end
      end
    end

    DefSpecNested::TARGET.defs_method
    DefSpecNested.should.method_defined?(:inherited_method, false)
    DefSpecNested::TARGET.should_not.respond_to? :inherited_method

    obj = DefSpecNested.new
    obj.inherited_method.should == obj
  ensure
    DefSpecNested.send(:remove_const, :TARGET)
end
