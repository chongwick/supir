    top = Class.new do
      class << self
        def inherited(cls); end
      end
    end

    class << top; private :inherited; end
    -> { Class.new(top) }.should_not.raise

    class << top; protected :inherited; end
    -> { Class.new(top) }.should_not.raise
