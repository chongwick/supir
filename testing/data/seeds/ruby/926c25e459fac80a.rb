    Proc.new {|&b| b.call}.call {1 + 1}.should == 2
    -> &b { b.call}.call {1 + 1}.should == 2
    proc {|&b| b.call}.call {1 + 1}.should == 2
