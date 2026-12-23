    foo = Class.new do
      def ziggy
        'piggy'
      end
      private :ziggy

      # make sure frame visibility is public
      public

      define_method :piggy, instance_method(:ziggy)
    end

    -> { foo.new.ziggy }.should.raise(NoMethodError)
    foo.new.piggy.should == 'piggy'
