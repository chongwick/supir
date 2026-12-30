def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def yield_size(*v2)
    v3 = v2.size()
    v4 = yield(v3)
end
v5 = method(:yield_size).to_proc()
v7 = :a
v8 = Array.new(256, v7)
v10 = :a
v14 = v5.call(v10) do |v12|
    break v12
end
v9 = :before
v19 = v5.call(*v8) do |v17|
    break v17
end
v20 = [v9, v14, v19]
v21 = :before
v23 = v8.size()
v24 = [v21, 1, v23]
v25 = __assert(v20, v24)
