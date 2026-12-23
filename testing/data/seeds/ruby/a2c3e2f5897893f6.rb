      eval <<~RUBY
        proc { |&nil| }.parameters.should == [[:noblock]]
      RUBY
