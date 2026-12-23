    time_before = GC.total_time
    GC.start
    GC.total_time.should >= time_before
