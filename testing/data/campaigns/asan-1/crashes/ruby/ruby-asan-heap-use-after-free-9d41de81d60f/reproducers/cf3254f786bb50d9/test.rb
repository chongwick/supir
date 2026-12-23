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
v44 = v3.each() do |v5|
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
    v18 = (0...v5)
    v20 = Set.[](v8, *v18)
    v21 = v20.reset()
    v22 = []
    v6 = Fiber.new() do
        v66 = []
        v28 = v20.each() do |v25|
            v26 = __append((v22 ||= []), v25)
            v27 = Fiber.yield()
        end
        next v28
    end
    v7 = true
    begin
        v33 = v20.reset()
    rescue StandardError => v35
    end
    while v6.alive?()
        v38 = v6.resume()
    end
    v40 = (0...v5)
    v42 = [v8, *v40]
    v43 = __assert(v22, v42)
end
