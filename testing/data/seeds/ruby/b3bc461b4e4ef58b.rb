    count = 1_000
    obj = Object.new
    ary = [obj, *Array.new(count - 1) { "x" }]
    obj.define_singleton_method(:to_s) do
      ary.replace([])
      "X"
    end
    str = "%s" * count
    assert_raise_with_message(RuntimeError, /array modified during formatting/) do
      str % ary
    end
