  one = 1
  define_method(:foo) do
    one
  end

  3.times.map { |i| foo + i }
