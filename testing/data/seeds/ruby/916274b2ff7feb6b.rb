  def foo(s, a, b, c, d, e)
    s.m1 = a
    s.m2 = b
    s.m3 = c
    s.m4 = d
    s.m5 = e
  end

  S = Struct.new(*(1..5).map { |i| :"m#{i}" })
  s = S.new
  foo(s, "f", [], {}, "b", "z") # compile
  GC.start
  GC.start # promote s to the old generation
  foo(s, "fo" + "o", [1, 2], { k: :v }, "ba" + "r", "ba" + "z")
  GC.start # a missing write barrier would lose the young objects here
  [s.m1, s.m2, s.m3, s.m4, s.m5]
