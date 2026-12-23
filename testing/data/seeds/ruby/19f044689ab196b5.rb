    values = []
    h = { a: -5, b: -3, c: -2, d: -1, e: -1 }
    h.each_value { |v| values << v }
    values.should == h.values
