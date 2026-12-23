    m = Class.new do
      instance_eval do
        def klass_method
          :test
        end
      end
    end

    m.klass_method.should == :test
    -> { Object.klass_method }.should.raise(NoMethodError)
