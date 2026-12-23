    count = GC.stat(:count)
    GC.start
    GC.stat(:count).should > count
