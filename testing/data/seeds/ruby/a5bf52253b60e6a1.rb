    block = Proc.new { |xxx| defined?(xxx) }
    block.call(1).should == "local-variable"
