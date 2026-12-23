    inc = proc { |n| n + 1 }

    double = Object.new
    def double.call(n); n * 2; end

    (inc << double).call(3).should == 7
