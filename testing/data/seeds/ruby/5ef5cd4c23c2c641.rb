  class MMNegCache
    def method_missing(name, *) = name == :foo ? :mm : super
  end

  rs = 2.times.map {
    Ractor.new {
      obj = MMNegCache.new
      a = obj.foo
      b = obj.foo
      Ractor.main << :ready
      Ractor.receive
      [a, b, obj.foo]
    }
  }
  2.times { Ractor.receive }
  MMNegCache.class_eval { def foo = :defined }
  rs.each { it << :go }
  rs.map(&:value)
