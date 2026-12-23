SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def __append(object, value)
    if Hash === object
        object[(object.keys.grep(Integer).max || -1) + 1] = value
    elsif object.respond_to?(:<<)
        object << value
    end
    value
rescue *SEQ_TOLERATED
    value
end
v3 = [0, 20]
v46 = v3.each() do |v5|
    v6 = nil
    v7 = false
    v8 = Object.new()
    v9 = :hash
    v16 = v8.define_singleton_method(v9) do
        if v7
            v7 = false
            v13 = v6.resume()
        end
        next 0
    end
    v17 = Hash.new(capacity: v5)
    v19 = (v17[v8] = 0)
    v23 = v5.times() do |v21|
        v22 = (v17[v21] = v21)
    end
    v24 = []
    v6 = Fiber.new() do
        v30 = v17.each_key() do |v27|
            v28 = __append((v24 ||= []), v27)
            v29 = Fiber.yield()
        end
        next v30
    end
    v7 = true
    begin
        v35 = v17.rehash()
    rescue StandardError => v37
    end
    while v6.alive?()
        v40 = v6.resume()
    end
    v42 = (0...v5)
    v44 = [v8, *v42]
    v45 = __assert(v24, v44)
end
