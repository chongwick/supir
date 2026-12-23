    stat = GC.stat
    stat.should.is_a?(Hash)
    stat.keys.should.include?(:count)
