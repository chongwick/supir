def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
class Foo_25
    def initialize(*)
    end
    def method(v28 = nil, *)
    end
end
v8 = Enumerator.new() do |v2|
    v4 = Fiber.yield(7)
    v6 = (Foo_25 << 1)
    next v6
end
v10 = v8.peek_values()
v11 = __assert(v10, 7)
v13 = v8.peek()
v14 = __assert(v13, 7)
v16 = v8.next_values()
v17 = __assert(v16, 7)
v19 = v8.next()
v20 = __assert(v19, 1)
begin
    v22 = v8.next()
rescue StandardError => v24
end
