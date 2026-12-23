  a = 1
  r = Ractor.new(2) do |x|
    v = [1].map { |y| a + x + y }.first
    [v, v * 2]
  end
  r.value
