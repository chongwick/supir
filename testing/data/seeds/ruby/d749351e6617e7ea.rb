    m = Class.new
    m.instance_eval do
      def klass_method
        :test
      end
    end

    m.klass_method.should == :test
    -> { Object.klass_method }.should.raise(NoMethodError)
