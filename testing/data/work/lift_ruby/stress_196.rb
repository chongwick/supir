def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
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
def fact_1(v3 = 6, *)
    v6 = nil
    v46 = 4
    puts(v46, 20)
    v58 = nil
    v22 = 0
    v22 = (v22 + v58)
    if __php_true(v22)
        v6 = 1
    else
        v6 = (v3 * 2 rescue __php_op(:*, v3, 2))
    end
    return v6
end
v46 = 4
puts(v46, 20)
v58 = nil
v16 = fact_1(v58)
v46 = 3
v3 = nil
v18 = __assert(v3, 720)
puts("builtin")
return
