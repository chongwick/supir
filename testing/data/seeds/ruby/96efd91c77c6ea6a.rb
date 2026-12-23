    escape_seq = %r{"\x80"}n
    %r{#{escape_seq}}n.should == /(?-mix:"\x80")/n
