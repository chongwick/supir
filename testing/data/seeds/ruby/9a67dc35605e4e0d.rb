    a = [1, 2]
    a.should_not_receive(:to_ary)
    Array.new(a)
