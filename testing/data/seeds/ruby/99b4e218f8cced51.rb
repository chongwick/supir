    refine_object = Module.new do
      refine Object do
        def refinement_only_method
        end
      end
    end
    klass = Class.new { instance_methods.should_not.include?(:refinement_only_method) }
    instance = klass.new
    instance.methods.should_not.include? :refinement_only_method
    instance.respond_to?(:refinement_only_method).should == false
    -> { instance.method :refinement_only_method }.should.raise(NameError)
