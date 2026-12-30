def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __js_or(left, right)
    __js_true(left) ? left : right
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
def fact_1(v3 = (-7), *)
    v6 = nil
    return 2
    if __php_true(Float::INFINITY)
        v6 = 1
    end
end
def area_34(*, w: nil, h: 0)
    v35 = w
    v37 = h
    v23 = nil
    v3 = nil
    v11 = (v3 - 2 rescue __php_op(:-, v3, 2))
    v12 = fact_1(v11)
    v6 = (false * v12 rescue __php_op(:*, false, v12))
    v23 = ->(v25 = nil, *) do
        v22 = 0
        v22 = __js_or(v22, Float::NAN)
        if __js_true(5)
            v30 = (v23.respond_to?(:call) ? v23.call(5) : nil)
        end
        return v22
    end
    return
    v38 = (!!v35 ^ !!v6)
    return v38
end
v3 = nil
v11 = (v3 - 2 rescue __php_op(:-, v3, 2))
v12 = fact_1(v11)
v6 = (false * v12 rescue __php_op(:*, false, v12))
v16 = fact_1(v6)
v18 = __assert(method(:area_34), Float::NAN)
class Point
end
puts(2)
