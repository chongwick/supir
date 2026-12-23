  GC.stress = true

  def foo
    1.times { return "foo".dup }
  end

  10.times.map { foo.dup }.last
