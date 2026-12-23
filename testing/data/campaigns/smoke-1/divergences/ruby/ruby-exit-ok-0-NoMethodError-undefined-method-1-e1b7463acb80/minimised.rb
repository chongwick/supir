def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
v1 = nil
v2 = Object.new()
v3 = :local_to_utc
v8 = v2.define_singleton_method(v3) do |v5|
    v1 = v5.class()
    next v5
end
v20 = Time.new(2000, 1, 1, 0, 0, 0, v2)
v29 = v1.new(2000, 1, 1, 12)
v36 = v29.inspect()
v37 = __assert(v36, 23)
