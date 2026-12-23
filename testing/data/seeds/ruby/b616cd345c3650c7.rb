  module M
    refine(Object) { def zzz = 1 }
  end
  using M

  def f = [[1], []].reject(&:empty?)

  Ractor.new do
    100_000.times { f; Object.new; "x" * 100 }
    :ok
  end.value.to_s
