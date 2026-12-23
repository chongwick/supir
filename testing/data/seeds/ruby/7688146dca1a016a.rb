def test(x)
  [Object.new, :a, :b].include?(x.to_sym)
end

[
  test("b"),
  test("c"),
]
