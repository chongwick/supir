def test(x)
  [:a, :b].include?(x)
end

[
  test(:b),
  test(:c),
]
