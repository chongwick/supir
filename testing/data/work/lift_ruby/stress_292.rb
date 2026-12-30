def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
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
def fact_1(v3 = (-9223372036854775808), *)
    v6 = nil
    v25 = (1 + 5)
    if __php_true(v25)
        v6 = 1
    end
    return v6
end
v3 = nil
puts(1)
v21 = nil
v5 = (v3 <= v21 rescue __php_op(:<=, v3, v21))
v16 = fact_1(v5)
v24 = ->(*) do
    v25 = __copy("builtin")
    v25 = (1 + 5)
    v23 = __copy(v25)
    return v25
end
v25 = __copy("builtin")
v18 = __assert(v16, v25)
v30 = (v25.respond_to?(:call) ? v25.call() : nil)
v6 = (5 * v30 rescue __php_op(:*, 5, v30))
