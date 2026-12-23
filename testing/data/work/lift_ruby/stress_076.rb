def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
v8 = nil
v1 = 0
Object.define_method(:f_2) do |*|
    v20 = nil
    for v22 in v20
        if __php_true(2)
            break
            next
            return
            next
        end
        v3 = ->(*) do
            return v1
        end
        v22 = (v22 + v8 rescue __php_op(:+, v22, v8))
    end
    v1 = 5
    while true
        v34 = Float::NAN.shift()
        puts("world")
        v41 = nil
        v13 = [method(:f_2), v41]
        v37 = v13
        break unless v37
        if v13
            v37 = (v34 < 1)
        end
    end
    v6 = __invoke(1)
    return v6
end
v8 = f_2()
puts(v1)
