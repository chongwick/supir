    original = GC.measure_total_time
    GC.measure_total_time = !original
    GC.measure_total_time.should == !original
