  def sink(*) = nil

  # Leave garbage in the stack slots that `split` is going to use.
  def dirty(ary)
    a = b = nil
    sink(Object.new, Object.new, Object.new)
  end

  def split(ary)
    *a, b = ary
    [a, b]
  end

  ary = [1, 2, 3, 4]
  dirty(ary)
  GC.stress = true
  split(ary)
