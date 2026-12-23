      klass = Class.new do
        def initialize
        end
      end

      -> { klass.new {} }.should_not complain(verbose: true)
