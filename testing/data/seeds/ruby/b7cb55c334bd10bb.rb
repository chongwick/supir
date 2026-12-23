    count_before = GC.count
    i = 0
    while GC.count <= count_before and i < 10
      GC.start
      i += 1
    end
    GC.count.should > count_before
