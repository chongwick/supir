    def self.m(*args, &block)
      [args, block]
    end

    args = [1, nil]
    m(*args, &args.pop).should == [[1, nil], nil]

    args = [1, nil]
    order = []
    m(*(order << :args; args), &(order << :block; args.pop)).should == [[1, nil], nil]
    order.should == [:args, :block]
